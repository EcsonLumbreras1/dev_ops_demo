// Prueba rápida local: requiere API corriendo en :3001
const API = process.env.API_URL || 'http://localhost:3001';


(async () => {
try {
const res = await fetch(`${API}/health`);
if (!res.ok) throw new Error('Health not OK');
const data = await res.json();
console.log('Health:', data);
process.exit(0);
} catch (e) {
console.error(e);
process.exit(1);
}
})();