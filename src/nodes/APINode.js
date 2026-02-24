// APINode.js — HTTP request node with method + URL configuration
import React, { useState } from "react";
import BaseNode from "./BaseNode";
import { Globe } from "lucide-react";

const APINode = ({ id }) => {
    const [method, setMethod] = useState("GET");
    const [url, setUrl] = useState("");

    return (
        <BaseNode
            id={id}
            title="API Request"
            icon={<Globe size={14} strokeWidth={2} />}
            accentColor="#22d3ee"
            inputs={["url", "headers", "body"]}
            outputs={["response", "status"]}
        >
            <div className="node-field-label">Method</div>
            <select
                className="node-select"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                style={{ marginBottom: 8 }}
            >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="PATCH">PATCH</option>
            </select>

            <div className="node-field-label">URL</div>
            <input
                className="node-input"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com"
            />
        </BaseNode>
    );
};

export default APINode;
