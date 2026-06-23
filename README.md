# Dev Kumar | AI Engineer Portfolio

A dark, responsive portfolio focused on production agentic AI, durable workflows, document intelligence, retrieval systems, and event-driven backend engineering.

## Live Site

- GitHub Pages: https://dsp25scm14k.github.io/_dev_AINative_AIEngineer/
- Repository: https://github.com/DSP25SCM14K/_dev_AINative_AIEngineer

## Role Research

The resume and current platform guidance point to five priorities for production AI engineering:

1. **Durable execution:** Long-running agent workflows need checkpointing and deterministic replay so work can pause, recover, and resume.
2. **Human oversight:** High-impact tool calls require explicit review states and resumable approval paths.
3. **Protocol-based tools:** MCP and schema-derived tools make integrations easier to compose, validate, and govern.
4. **Retrieval quality:** Chunking, metadata, citations, reranking, and evaluation matter as much as model selection.
5. **AI operations:** Quality, latency, cost, regressions, and incident response must be observable across each workflow step.

Primary technical references:

- [LangGraph durable execution](https://docs.langchain.com/oss/python/langgraph/durable-execution)
- [LangGraph human-in-the-loop](https://docs.langchain.com/oss/python/langgraph/human-in-the-loop)
- [Model Context Protocol architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [Amazon Bedrock model evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation.html)
- [Amazon Bedrock AgentCore observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html)

## Portfolio Highlights

- Full-bleed generated hero artwork showing an agentic AI control plane
- Animated background network, hero parallax, rotating focus text, and count-up metrics
- Responsive production-agent architecture diagram
- All 12 professional experience bullets from the supplied resume
- 15 projects with source links and available live demos
- Filterable project gallery
- IEEE publication, source notebook, and certificate
- GitHub and LeetCode links
- No professional-network profile link and no footer
- Reduced-motion support

## Technology

Static HTML, CSS, and JavaScript. No build step is required.

## Local Preview

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765`.

## Deployment

The workflow in `.github/workflows/pages.yml` deploys the repository root to GitHub Pages on every push to `main`.
