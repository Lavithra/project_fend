const fs = require('fs');
const path = require('path');

// Find the main map file
const jsDir = path.join(__dirname, 'build', 'static', 'js');
let mapFile;
try {
    const files = fs.readdirSync(jsDir);
    mapFile = files.find(f => f.startsWith('main.') && f.endsWith('.js.map'));
} catch (e) {
    console.error("Could not list build/static/js", e);
    process.exit(1);
}

if (!mapFile) {
    console.error("No source map found!");
    process.exit(1);
}

const mapPath = path.join(jsDir, mapFile);
console.log(`Reading source map: ${mapPath}`);

const mapData = JSON.parse(fs.readFileSync(mapPath, 'utf8'));

if (!mapData.sources || !mapData.sourcesContent) {
    console.error("Map data missing sources or sourcesContent");
    process.exit(1);
}

const outBase = path.join(__dirname, 'src_recovered');
if (!fs.existsSync(outBase)) {
    fs.mkdirSync(outBase);
}

mapData.sources.forEach((sourcePath, index) => {
    const content = mapData.sourcesContent[index];
    if (!content) return;

    // sourcePath is often like "webpack:///./src/App.js" or "../src/App.js" or "src/App.js"
    // We want to extract only files that look like they belong to the user's source.
    // Usually they contain "src/" and NOT "node_modules".

    if (sourcePath.includes('node_modules')) return;

    // Normalize path
    // Remove webpack:/// prefixes
    let cleanPath = sourcePath.replace('webpack:///', '');
    // Remove leading ./ or ../
    cleanPath = cleanPath.replace(/^(\.\/|\.\.\/)+/, '');

    // Only interest in files starting with src/ (or just files that we can map to src)
    // If it starts with src/, keep it.
    if (!cleanPath.startsWith('src/') && !cleanPath.startsWith('src\\')) {
        // Some maps might just be "App.js". Let's assume if it's not node_modules it might be source.
        // But usually CRA puts them under src/

        // Let's dump everything non-node_modules into src_recovered to be safe
    }

    const fullPath = path.join(outBase, cleanPath);
    const dir = path.dirname(fullPath);

    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(fullPath, content);
    console.log(`Recovered: ${cleanPath}`);
});

console.log("Recovery complete. Check src_recovered folder.");
