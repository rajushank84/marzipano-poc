var APP_DATA = {
  "scenes": [
    {
      "id": "0-office",
      "name": "Office",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.655091392447213,
        "pitch": 0.03458517176871112,
        "fov": 1.3337575783708029
      },
      "linkHotspots": [
        {
          "yaw": -2.953609467930434,
          "pitch": 0.7374144043113322,
          "rotation": 5.497787143782138,
          "target": "2-kitchen"
        },
        {
          "yaw": -2.597062315794208,
          "pitch": 0.7111476169012008,
          "rotation": 0.7853981633974483,
          "target": "1-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-bedroom",
      "name": "Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": 0.13070519212557485,
        "pitch": 0.12304962680146758,
        "fov": 1.3686498735955976
      },
      "linkHotspots": [
        {
          "yaw": -1.757192335591542,
          "pitch": 0.4816417266065116,
          "rotation": 0,
          "target": "2-kitchen"
        },
        {
          "yaw": -1.9712756988753881,
          "pitch": 0.5476477034900356,
          "rotation": 4.71238898038469,
          "target": "0-office"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "yaw": -0.580875169506033,
        "pitch": 0.40840573951533443,
        "fov": 1.3686498735955976
      },
      "linkHotspots": [
        {
          "yaw": 2.928600709522378,
          "pitch": 0.29268185698670734,
          "rotation": 0,
          "target": "1-bedroom"
        },
        {
          "yaw": -2.977288335290929,
          "pitch": 0.38375838326038547,
          "rotation": 0.7853981633974483,
          "target": "0-office"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
