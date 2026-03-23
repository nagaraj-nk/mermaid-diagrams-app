const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint returning diagram metadata
app.get('/api/diagrams', (req, res) => {
  res.json({
    categories: [
      {
        name: 'Classic (Stable)',
        icon: '✅',
        diagrams: ['Flowchart', 'Sequence Diagram', 'Class Diagram', 'State Diagram',
                   'Entity Relationship Diagram', 'User Journey', 'Gantt', 'Pie Chart',
                   'Requirement Diagram', 'GitGraph Diagram']
      },
      {
        name: 'Experimental',
        icon: '🦺⚠️',
        diagrams: ['C4 Diagram']
      },
      {
        name: 'Newer Additions',
        icon: '🆕',
        diagrams: ['Mindmaps', 'Timeline', 'ZenUML', 'Quadrant Chart']
      },
      {
        name: 'Latest & Hot 🔥',
        icon: '🔥',
        description: 'These are the most recently added diagram types — the fire emoji marks them as new/hot features in the Mermaid ecosystem',
        diagrams: ['Sankey', 'XY Chart', 'Block Diagram', 'Packet', 'Kanban',
                   'Architecture', 'Radar', 'Treemap', 'Venn']
      }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🧜‍♀️ Mermaid Diagrams App running at http://localhost:${PORT}`);
});
