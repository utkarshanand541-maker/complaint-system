# Sentinel Secure Protocol UI

This is a premium, fully interactive, single-page incident management application based on the **Sentinel Cyber Emerald Edition** Stitch design.

## Features Implemented
- **Dashboard Command Center**: Real-time metrics calculations (Open Cases, Avg. Resolution Time, Satisfaction Rates) based on the state.
- **Incident Creation (Initialize Protocol)**: A dynamic form with validations to submit new cases.
- **Active Incident Management**: Real-time case listing with stateful search, status filter, sorting, and inline case details.
- **Detailed Investigations Panel**: View timelines, update investigation status, upload evidence (drag-and-drop simulation), and post notes in the encrypted comment feed.
- **System Logs**: Automatic activity tracking for every event (case logged, commented, resolved, evidence uploaded) in a live sidebar feed.
- **Persistent LocalStorage**: Fully persistent data store that preserves all cases, timeline logs, and comments across browser reloads.
- **Toast Notifications**: Interactive feedback on every action (e.g., "Case-8942 Escalated to Critical").

## Quick Start
1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
3. **Build for Production**:
   ```bash
   npm run build
   ```
