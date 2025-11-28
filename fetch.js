const axios = require('axios');
const fs = require('fs');

const url = 'https://sheets.googleapis.com/v4/spreadsheets/1CEG6gTqi7DHORF3omp5m0xFqfjB9RUbuCXOtdZCaK-0/values/defenses?alt=json&key=' + process.env['KEY'];
const outputFile = 'buildings.json';

axios.get(url)
  .then(response => {
    const jsonData = response.data.values;

    var output = [];
    for (var i = 1; i < jsonData.length; i++) {
       var row = {}
       row['Name'] = jsonData[i][0];
       row['Level'] = jsonData[i][1];
       row['Town Hall Required'] = jsonData[i][2];
       row['Damage Per Second'] = jsonData[i][3];
       row['Damage Per Hit'] = jsonData[i][4];
       row['Hitpoints'] = jsonData[i][5];
       row['Build Cost'] = jsonData[i][6];
       row['Build Time'] = jsonData[i][7];
       row['Experience Gained'] = jsonData[i][8];
       row['Range'] = jsonData[i][9];
       row['Damage Type'] = jsonData[i][10];
       row['Targets'] = jsonData[i][11];
       row['Favourite Target'] = jsonData[i][12];
       row['Size'] = jsonData[i][13];
       row['Attack Speed'] = jsonData[i][14];
       row['Burst Fire'] = jsonData[i][15];
       output.push(row);
    }
    
    // Write JSON data to a file
    fs.writeFile(outputFile, JSON.stringify(output, null, 2), err => {
      if (err) {
        console.error('Error writing JSON file:', err);
      } else {
        console.log('JSON data has been written to', outputFile);
      }
    });
  })
  .catch(error => {
    console.error('Error fetching JSON:', error);
  });