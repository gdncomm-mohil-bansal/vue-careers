<template>
  <div class="about">
    <h1>About This Application</h1>

    <div class="content">
      <section>
        <h2>Purpose</h2>
        <p>
          This Vue 3 application demonstrates student ranking management with sorting
          functionality. It showcases state management using Pinia, Vue Router with lazy
          loading, and component-based architecture.
        </p>
      </section>

      <section>
        <h2>Technologies Used</h2>
        <ul>
          <li><strong>Vue 3</strong> - Progressive JavaScript framework</li>
          <li><strong>Pinia</strong> - State management for Vue</li>
          <li><strong>Vue Router</strong> - Official router for Vue.js</li>
          <li><strong>Vite</strong> - Build tool and development server</li>
        </ul>
      </section>

      <section>
        <h2>Features</h2>
        <ul>
          <li>Three routes: Home, Careers, About</li>
          <li>Lazy-loaded routes for Careers and About pages</li>
          <li>Student data stored in Pinia store</li>
          <li>Sorting by marks (highest to lowest, lowest to highest)</li>
          <li>Two display components: Table and List views</li>
        </ul>
      </section>

      <section>
        <h2>Project Structure</h2>
        <pre>
src/
├── components/        # Reusable Vue components
│   ├── StudentTable.vue
│   └── StudentList.vue
├── router/            # Vue Router configuration
│   └── index.js
├── stores/            # Pinia stores
│   └── students.js
├── views/             # Route-level components
│   ├── HomeView.vue
│   ├── CareersView.vue
│   └── AboutView.vue
├── App.vue
└── main.js
        </pre>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  margin-bottom: 2rem;
}

.content section {
  margin-bottom: 2rem;
}

h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

p {
  line-height: 1.6;
  color: #555;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 0.4rem 0;
  color: #555;
}

pre {
  background: #f4f4f4;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.9rem;
}
</style>
