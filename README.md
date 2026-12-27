# SohayLink

SohayLink helps people find nearby community help through a human page and an open agent interface

## Live site

https://jubayer340.github.io/SohayLink/

## What it does

- Search sample helpers by kind of help and area and words about the need
- Save a draft request in the visitor browser
- List saved requests
- Mark a request ready only after user approval
- Cancel a saved request

## Agent files

- agent-manifest.json describes the site and its actions
- sohaylink.network.json defines a front desk and a community matcher and a request writer
- site-actions.js holds the shared actions for people and agents
- bridge/action-bridge.html connects the actions to the runtime

## Free demo

The human demo works without an account and without a model key and without a fee
Live model chat can use a visitor supplied key in the agent settings
Demo listings are sample profiles and draft requests stay in the visitor browser

## Runtime credit

The deployment adds the open runtime from cognizant-ai-labs/agentic-web and keeps its license with the deployed site
