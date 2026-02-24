# main.py — FastAPI backend with DAG validation

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from collections import defaultdict, deque

app = FastAPI()

# CORS — allow frontend to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the graph formed by nodes and edges is a DAG
    using Kahn's algorithm (topological sort via BFS).
    Returns True if the graph is a DAG, False otherwise.
    """
    # Build adjacency list and in-degree map
    node_ids = set()
    for node in nodes:
        node_ids.add(node.get("id", ""))

    adj = defaultdict(list)
    in_degree = defaultdict(int)

    # Initialize in-degree for all nodes
    for nid in node_ids:
        in_degree[nid] = 0

    for edge in edges:
        source = edge.get("source", "")
        target = edge.get("target", "")
        if source in node_ids and target in node_ids:
            adj[source].append(target)
            in_degree[target] += 1

    # BFS — start from nodes with in-degree 0
    queue = deque()
    for nid in node_ids:
        if in_degree[nid] == 0:
            queue.append(nid)

    visited_count = 0
    while queue:
        current = queue.popleft()
        visited_count += 1

        for neighbor in adj[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If all nodes were visited, no cycle exists → it's a DAG
    return visited_count == len(node_ids)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(request: PipelineRequest):
    num_nodes = len(request.nodes)
    num_edges = len(request.edges)
    dag = is_dag(request.nodes, request.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag,
        "error": None if dag else "Cycle detected",
    }
