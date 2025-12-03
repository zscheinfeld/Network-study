const nodeFilterSelector = document.getElementById("nodeFilterSelect");
const edgeFilters = document.getElementsByName("edgesFilter");

function startNetwork(data) {
  const container = document.getElementById("mynetwork");
  const options = {
    nodes: {
      font: {
        face: 'Post', // Typeface name
        color: '#333333', // Font color
        size: 16,
      },
      color: 'white' 
    },
    edges: {
      font: {
        size: 14,
        face: 'Verdana',
        color: '#666666'
      }
    },
    physics: {
      enabled: true, // Ensure physics is on
      stabilization: {
        enabled: false // Disable the automatic stabilization phase
      },
      barnesHut: {
        // Adjust forces for subtle movement
        gravitationalConstant: -2000, // Slightly less pull
        centralGravity: 0.00, // Lower central pull
        springLength: 90, // Shorter springs for closer nodes
        springConstant: 0.01, // Softer springs
        damping: 0.09 // Less damping means more persistent motion
      },
      solver: 'barnesHut', // Use the barnesHut solver for performance and tuning
      timestep: 0.05 // Smaller timestep for smoother, less jittery motion
    }

  };

  // Create network and store reference
  const network = new vis.Network(container, data, options);

  // Set zoom on load — use setTimeout since stabilization is disabled
  setTimeout(() => {
    network.moveTo({
      scale: .7,   // smaller = zoomed out, larger = zoomed in
      animation: true
    });
  }, 100);
}

/**
 * In this example we do not mutate nodes or edges source data.
 */
const nodes = new vis.DataSet([
  { id: 1, label: "Alexander Williams", nationality: "American", birthdecade: "1940s" },
  { id: 2, label: "Alice Notley", nationality: "American", birthdecade: "1940s" },
  { id: 3, label: "Allen Ginsberg", nationality: "American", birthdecade: "1920s" },
  { id: 4, label: "Amiri Baraka", nationality: "American", birthdecade: "1930s" },
  { id: 5, label: "Anne Waldman", nationality: "American", birthdecade: "1940s" },
  { id: 6, label: "Audre Lorde", nationality: "American", birthdecade: "1930s" },
  { id: 7, label: "CAConrad", nationality: "American", birthdecade: "1960s" },
  { id: 8, label: "Cathy Park Hong", nationality: "American", birthdecade: "1970s" },
  { id: 9, label: "Claudia Rankine", nationality: "American", birthdecade: "1960s" },
  { id: 10, label: "Diane Seuss", nationality: "American", birthdecade: "1950s" },
  { id: 11, label: "E. E. Cummings", nationality: "American", birthdecade: "1890s" },
  { id: 12, label: "Elizabeth Bishop", nationality: "American", birthdecade: "1910s" },
  { id: 13, label: "Ellen Bryant Voigt", nationality: "American", birthdecade: "1940s" },
  { id: 14, label: "Etel Adnan", nationality: "Lebanese-American", birthdecade: "1920s" },
  { id: 15, label: "Forrest Gander", nationality: "American", birthdecade: "1950s" },
  { id: 16, label: "Frank O'Hara", nationality: "American", birthdecade: "1920s" },
  { id: 17, label: "Fred Moten", nationality: "American", birthdecade: "1960s" },
  { id: 18, label: "Gregory Corso", nationality: "American", birthdecade: "1930s" },
  { id: 19, label: "Gwendolyn Brooks", nationality: "American", birthdecade: "1910s" },
  { id: 20, label: "Helen Vendler", nationality: "American", birthdecade: "1930s" },
  { id: 21, label: "Hiromi Itō", nationality: "Japanese", birthdecade: "1950s" },
  { id: 22, label: "Jean Valentine", nationality: "American", birthdecade: "1930s" },
  { id: 23, label: "John Ashbery", nationality: "American", birthdecade: "1920s" },
  { id: 24, label: "John Berryman", nationality: "American", birthdecade: "1910s" },
  { id: 25, label: "Jorge Luis Borges", nationality: "Argentine", birthdecade: "1890s" },
  { id: 26, label: "Louise Glück", nationality: "American", birthdecade: "1940s" },
  { id: 27, label: "Lucille Clifton", nationality: "American", birthdecade: "1930s" },
  { id: 28, label: "Lynn Xu", nationality: "?", birthdecade: "1980s" },
  { id: 29, label: "Mary Ruefle", nationality: "American", birthdecade: "1950s" },
  { id: 30, label: "Natalie Diaz", nationality: "Mojave American", birthdecade: "1970s" },
  { id: 31, label: "Nathaniel Mackey", nationality: "American", birthdecade: "1940s" },
  { id: 32, label: "Ocean Vuong", nationality: "American?", birthdecade: "1980s" },
  { id: 33, label: "Paul Muldoon", nationality: "American", birthdecade: "1950s" },
  { id: 34, label: "Rae Armantrout", nationality: "American", birthdecade: "1940s" },
  { id: 35, label: "Raúl Zurita", nationality: "Chilean", birthdecade: "1950s" },
  { id: 36, label: "Robert Creeley", nationality: "American", birthdecade: "1920s" },
  { id: 37, label: "Robert Duncan", nationality: "American", birthdecade: "1910s" },
  { id: 38, label: "Robert Lowell", nationality: "American", birthdecade: "1910s" },
  { id: 39, label: "Seamus Heaney", nationality: "Irish", birthdecade: "1930s" },
  { id: 40, label: "Tomas Tranströmer", nationality: "Swedish", birthdecade: "1930s" },
  { id: 41, label: "Wallace Stevens", nationality: "American", birthdecade: "1870s" },
]);


const edges = new vis.DataSet([
  // VERIFIED: "readTogether" connections from CSV data (red/coral)
  { from: 14, to: 2, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 1, to: 31, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 34, to: 29, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 8, to: 4, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 4, to: 18, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 38, to: 24, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 12, to: 38, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 19, to: 27, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 7, to: 10, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 7, to: 5, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 30, to: 32, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 15, to: 35, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 39, to: 33, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 39, to: 13, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 39, to: 26, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 13, to: 26, relation: "readTogether", color: { color: "#FF5050" } },
  { from: 21, to: 28, relation: "readTogether", color: { color: "#FF5050" } },
  
  // VERIFIED: "introducedOther" connections from CSV data (blue)
  { from: 3, to: 4, relation: "introducedOther", color: { color: "#5EB5F3" } },
  { from: 3, to: 18, relation: "introducedOther", color: { color: "#5EB5F3" } },
  { from: 38, to: 12, relation: "introducedOther", color: { color: "#5EB5F3" } },
  { from: 20, to: 39, relation: "introducedOther", color: { color: "#5EB5F3" } },
  
  // BEST GUESS: "readOther" connections based on literary movements & overlapping lifespans (green)
  { from: 2, to: 3, relation: "readOther", color: { color: "#27B715" } }, // Alice Notley → Allen Ginsberg (NY School/Beat)
  { from: 5, to: 3, relation: "readOther", color: { color: "#27B715" } }, // Anne Waldman → Allen Ginsberg (Beat adjacent)
  { from: 31, to: 3, relation: "readOther", color: { color: "#27B715" } }, // Nathaniel Mackey → Allen Ginsberg
  { from: 23, to: 16, relation: "readOther", color: { color: "#27B715" } }, // John Ashbery → Frank O'Hara (NY School peers)
  { from: 2, to: 16, relation: "readOther", color: { color: "#27B715" } }, // Alice Notley → Frank O'Hara (NY School)
  { from: 5, to: 16, relation: "readOther", color: { color: "#27B715" } }, // Anne Waldman → Frank O'Hara
  { from: 26, to: 38, relation: "readOther", color: { color: "#27B715" } }, // Louise Glück → Robert Lowell (Confessional)
  { from: 13, to: 38, relation: "readOther", color: { color: "#27B715" } }, // Ellen Bryant Voigt → Robert Lowell
  { from: 24, to: 38, relation: "readOther", color: { color: "#27B715" } }, // John Berryman → Robert Lowell (Confessional peers)
  { from: 6, to: 4, relation: "readOther", color: { color: "#27B715" } }, // Audre Lorde → Amiri Baraka (Black Arts Movement)
  { from: 27, to: 19, relation: "readOther", color: { color: "#27B715" } }, // Lucille Clifton → Gwendolyn Brooks
  { from: 9, to: 6, relation: "readOther", color: { color: "#27B715" } }, // Claudia Rankine → Audre Lorde
  { from: 17, to: 4, relation: "readOther", color: { color: "#27B715" } }, // Fred Moten → Amiri Baraka
  { from: 12, to: 41, relation: "readOther", color: { color: "#27B715" } }, // Elizabeth Bishop → Wallace Stevens (Modernist)
  { from: 23, to: 41, relation: "readOther", color: { color: "#27B715" } }, // John Ashbery → Wallace Stevens
  { from: 38, to: 11, relation: "readOther", color: { color: "#27B715" } }, // Robert Lowell → E. E. Cummings
  { from: 34, to: 36, relation: "readOther", color: { color: "#27B715" } }, // Rae Armantrout → Robert Creeley (Language poetry)
  { from: 29, to: 23, relation: "readOther", color: { color: "#27B715" } }, // Mary Ruefle → John Ashbery
  { from: 31, to: 37, relation: "readOther", color: { color: "#27B715" } }, // Nathaniel Mackey → Robert Duncan
  { from: 8, to: 9, relation: "readOther", color: { color: "#27B715" } }, // Cathy Park Hong → Claudia Rankine (Contemporary)
  { from: 30, to: 9, relation: "readOther", color: { color: "#27B715" } }, // Natalie Diaz → Claudia Rankine
  { from: 32, to: 30, relation: "readOther", color: { color: "#27B715" } }, // Ocean Vuong → Natalie Diaz
  { from: 15, to: 25, relation: "readOther", color: { color: "#27B715" } }, // Forrest Gander → Jorge Luis Borges (translator)
  { from: 23, to: 25, relation: "readOther", color: { color: "#27B715" } }, // John Ashbery → Jorge Luis Borges
  { from: 39, to: 40, relation: "readOther", color: { color: "#27B715" } }, // Seamus Heaney → Tomas Tranströmer (Nobel laureates)
  { from: 26, to: 12, relation: "readOther", color: { color: "#27B715" } }, // Louise Glück → Elizabeth Bishop
  { from: 29, to: 12, relation: "readOther", color: { color: "#27B715" } }, // Mary Ruefle → Elizabeth Bishop
  { from: 22, to: 12, relation: "readOther", color: { color: "#27B715" } }, // Jean Valentine → Elizabeth Bishop
]);

/**
 * filter values are updated in the outer scope.
 * in order to apply filters to new values, DataView.refresh() should be called
 */
let nodeFilterValue = "";
const edgesFilterValues = {
  readTogether: true,
  introducedOther: true,
  readOther: true,
};

/*
      filter function should return true or false
      based on whether item in DataView satisfies a given condition.
    */
      const nodesFilter = (node) => {
        if (nodeFilterValue === "") {
          return true;
        }
        // Match the selected nationality exactly
        return node.nationality === nodeFilterValue;
      };

const edgesFilter = (edge) => {
  return edgesFilterValues[edge.relation];
};

const nodesView = new vis.DataView(nodes, { filter: nodesFilter });
const edgesView = new vis.DataView(edges, { filter: edgesFilter });

nodeFilterSelector.addEventListener("change", (e) => {
  // set new value to filter variable
  nodeFilterValue = e.target.value;
  /*
        refresh DataView,
        so that its filter function is re-calculated with the new variable
      */
  nodesView.refresh();
});

edgeFilters.forEach((filter) =>
  filter.addEventListener("change", (e) => {
    const { value, checked } = e.target;
    edgesFilterValues[value] = checked;
    edgesView.refresh();
  }),
);

startNetwork({ nodes: nodesView, edges: edgesView });