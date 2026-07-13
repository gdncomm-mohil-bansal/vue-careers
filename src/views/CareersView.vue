<script setup>
import StudentTable from '../components/StudentTable.vue'
import StudentList from '../components/StudentList.vue'
</script>

<template>
  <div class="careers">
    <h1>Careers - Student Rankings</h1>
    <p>View student rankings displayed in two different components.</p>

    <div class="components-container">
      <div class="component-section">
        <h2>Table View</h2>
        <StudentTable />
      </div>

      <div class="component-section">
        <h2>List View</h2>
        <StudentList />
      </div>
    </div>
  </div>
</template>

<style scoped>
.careers {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.components-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
}

.component-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
}

.component-section h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

@media (max-width: 900px) {
  .components-container {
    grid-template-columns: 1fr;
  }
}
</style>
