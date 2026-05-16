const express = require('express');
const cors    = require('cors');
const fs      = require('fs');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// Fichier où on stocke le compteur
const DATA_FILE = path.join(__dirname, 'counter.json');

// ── CORS : autorise toutes les origines (Blogger inclus) ──
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// ── Helpers lecture / écriture ──
function readCount() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify({ count: 24600 }));
    }
    var data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return typeof data.count === 'number' ? data.count : 24600;
  } catch (e) {
    return 24600;
  }
}

function writeCount(n) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ count: n }));
  } catch (e) {
    // silencieux
  }
}

// ── Route GET /count — lire le compteur ──
app.get('/count', function(req, res) {
  var count = readCount();
  res.json({ count: count });
});

// ── Route POST /increment — incrémenter de +1 ──
app.post('/increment', function(req, res) {
  var count = readCount() + 1;
  writeCount(count);
  res.json({ count: count });
});

// ── Route GET / — health check (Render en a besoin) ──
app.get('/', function(req, res) {
  res.json({ status: 'ok', service: 'fc27-counter' });
});

// ── Démarrage ──
app.listen(PORT, function() {
  console.log('FC27 counter server running on port ' + PORT);
});
