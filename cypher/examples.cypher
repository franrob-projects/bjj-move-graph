// ============================================================
// BJJ Move Graph — Example Cypher Queries
// Run these in the Neo4j Browser at http://localhost:7474
// ============================================================


// ── 1. All positions and their available techniques ──────────────────────────
MATCH (p:Position)-[r:AVAILABLE_FROM]->(t:Technique)
RETURN p.name AS position, t.name AS technique, t.type AS type, r.setup_frequency AS frequency
ORDER BY p.name, r.setup_frequency DESC;


// ── 2. Most common submission techniques overall ─────────────────────────────
MATCH (t:Technique {type: 'submission'})
RETURN t.name AS submission, t.competition_frequency AS frequency, t.difficulty AS difficulty
ORDER BY t.competition_frequency DESC;


// ── 3. Top submission chains (technique A sets up technique B) ───────────────
MATCH (a:Technique {type: 'submission'})-[r:CHAINS_INTO]->(b:Technique {type: 'submission'})
RETURN a.name AS from_submission,
       b.name AS to_submission,
       r.frequency AS combination_frequency,
       r.notes AS how_it_works
ORDER BY r.frequency DESC
LIMIT 10;


// ── 4. Shortest path from Closed Guard to Back Control ──────────────────────
MATCH (start:Position {id: 'closed-guard'}),
      (end:Position   {id: 'back-control'})
MATCH path = shortestPath((start)-[*..8]-(end))
RETURN [node IN nodes(path) | coalesce(node.name, '')] AS path_names,
       length(path) AS steps;


// ── 5. All paths from Mount to a submission (max 4 steps) ───────────────────
MATCH (start:Position {id: 'mount'})
MATCH path = (start)-[*1..4]->(sub:Technique {type: 'submission'})
RETURN sub.name AS submission,
       [node IN nodes(path) | coalesce(node.name, '')] AS full_path,
       length(path) AS steps,
       sub.competition_frequency AS sub_frequency
ORDER BY steps ASC, sub_frequency DESC
LIMIT 8;


// ── 6. Techniques with the most connections (hub moves) ─────────────────────
MATCH (t:Technique)
OPTIONAL MATCH (t)-[out]->()
OPTIONAL MATCH ()-[in]->(t)
WITH t, count(DISTINCT out) AS outDegree, count(DISTINCT in) AS inDegree
RETURN t.name AS technique,
       t.type AS type,
       inDegree  AS incoming_relationships,
       outDegree AS outgoing_relationships,
       inDegree + outDegree AS total_connections
ORDER BY total_connections DESC
LIMIT 10;


// ── 7. What counters the double-leg takedown? ────────────────────────────────
MATCH (counter:Technique)-[:COUNTERS]->(t:Technique {id: 'double-leg-takedown'})
RETURN counter.name AS counter_technique, counter.type AS type;


// ── 8. Full guard game: all attacks and chains from Closed Guard ─────────────
MATCH (p:Position {id: 'closed-guard'})-[avail:AVAILABLE_FROM]->(t:Technique)
OPTIONAL MATCH (t)-[chain:CHAINS_INTO]->(next:Technique)
RETURN t.name AS technique,
       t.type AS type,
       avail.setup_frequency AS setup_freq,
       collect(next.name) AS chains_into
ORDER BY avail.setup_frequency DESC;


// ── 9. Gi-only techniques and what positions they come from ──────────────────
MATCH (p:Position)-[r:AVAILABLE_FROM]->(t:Technique {gi_only: true})
RETURN t.name AS gi_technique, collect(p.name) AS available_from, t.competition_frequency AS freq
ORDER BY t.competition_frequency DESC;


// ── 10. Risk map: dominant positions ranked by submission threat ─────────────
MATCH (p:Position {dominant: 'top'})-[r:AVAILABLE_FROM]->(t:Technique {type: 'submission'})
WITH p, count(t) AS submission_count, avg(r.setup_frequency) AS avg_threat
RETURN p.name AS position,
       submission_count,
       round(avg_threat) AS avg_setup_frequency
ORDER BY submission_count DESC;


// ── 11. The guard game triangle: triangle ↔ armbar ↔ omoplata ───────────────
MATCH path = (a:Technique)-[:CHAINS_INTO*1..2]-(b:Technique)
WHERE a.id IN ['triangle-choke', 'armbar', 'omoplata']
  AND b.id IN ['triangle-choke', 'armbar', 'omoplata']
  AND a <> b
RETURN DISTINCT
       [node IN nodes(path) | node.name] AS combination,
       length(path) AS steps;


// ── 12. Which techniques does Back Control threaten? (with frequency) ─────────
MATCH (p:Position {id: 'back-control'})-[r:AVAILABLE_FROM]->(t:Technique)
RETURN t.name AS technique,
       t.type AS type,
       r.setup_frequency AS how_often_attempted,
       t.competition_frequency AS overall_competition_frequency
ORDER BY r.setup_frequency DESC;
