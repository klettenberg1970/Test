
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Aktuellen Ordner ermitteln
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function exportCode() {

    const files = [
        'snake.html',
        'snake.css',
        'snake.js'
    ];

    let output = '';

    for (const file of files) {

        const filePath = path.join(__dirname, file);

        try {
            const content = await fs.readFile(filePath, 'utf8');

            output += `
========================================
DATEI: ${file}
========================================

${content}

`;

            console.log(`Eingelesen: ${file}`);

        } catch (error) {
            console.log(`Nicht gefunden: ${file}`);
        }
    }

    const outputPath = path.join(__dirname, 'snake.txt');

    await fs.writeFile(outputPath, output, 'utf8');

    console.log('\nExport erfolgreich!');
    console.log(`Gespeichert: ${outputPath}`);
}

exportCode();
