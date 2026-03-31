var planets = [ 
  ['Pluto', 0.06], 
  ['Neptune', 1.148], 
  ['Uranus', 0.917], 
  ['Saturn', 1.139], 
  ['Jupiter', 2.640], 
  ['Mars', 0.3895], 
  ['Moon', 0.1655], 
  ['Earth', 1], 
  ['Venus', 0.9032], 
  ['Mercury', 0.377], 
  ['Sun', 27.9] 
];

var planetSelect = document.getElementById('planets');
planets.reverse();

planets.forEach(function(planet) {
  var option = document.createElement('option');
  option.value = planet[0];
  option.textContent = planet[0];
  planetSelect.appendChild(option);
});

function calculateWeight(weight, planetName) {
  for (var i = 0; i < planets.length; i++) {
    if (planets[i][0] === planetName) {
      return weight * planets[i][1];
    }
  }
}

function handleClickEvent(e) {
  var userWeight = Number(document.getElementById('user-weight').value);
  var planetDropdown = document.getElementById('planets');
  var planetName = planetDropdown.options[planetDropdown.selectedIndex].text;
  var result = calculateWeight(userWeight, planetName);

  document.getElementById('output').textContent =
    'If you were on ' + planetName + ', you would weigh ' + result.toFixed(2) + 'lbs!';
}

document.getElementById('calculate-button').onclick = handleClickEvent;