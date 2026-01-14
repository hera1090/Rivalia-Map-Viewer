// Example configuration for map.js
// Copy these settings to map.js after setting up Netlify

var mapConfig = {
    // Netlify URL - substitua 'rivalia-map-assets-xxxxx' pela URL do seu Netlify
    imagesUrl: 'https://rivalia-map-assets-xxxxx.netlify.app/map/',
    outfitsUrl: 'https://rivalia-map-assets-xxxxx.netlify.app/outfits/',
    
    // Rest of config...
    imagesExtension: '.jpg',
    mapName: 'RIVALIA',
    startPosition: {x: 32000, y: 32000, z: 7},
    startZoom: 14,
    minZoom: 12,
    maxZoom: 18,
    
    streamPlayers: false,
    streamUpdateURL: 'update.php',
    streamUpdateOutfitsURL: 'update_outfits.php',
    disableClusteringAtZoom: 14,
    streamAnimationFramesPerSecond: 25,
    
    streamOutfit: false,
    streamHideOutfitOnZoom: 14,
    itemGeneratorURL: 'http://item-images.ots.me/1092/',
    outfitGeneratorURL: 'http://outfit-images.ots.me/outfit.php?',
    outfitAnimatedGeneratorURL: 'http://outfit-images.ots.me/animatedOutfits1090/animoutfit.php?',
    
    creaturesDataURL: (window.location.protocol === 'file:') ? 'creaturesData.json' : 'creaturesData.php',
    drawMonstersMinimumZoom: 14,
    drawNpcsMinimumZoom: 13,
}

