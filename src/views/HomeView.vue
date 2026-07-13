<script setup>
import { useStudentStore } from '../stores/students'

const store = useStudentStore()
</script>

<template>
  <div class="home">
    <h1>Welcome to Vue Careers</h1>
    <p>This application displays student rankings with sorting functionality.</p>

    <div class="stats">
      <div class="stat-card">
        <h3>Total Students</h3>
        <p class="stat-number">{{ store.students.length }}</p>
      </div>
      <div class="stat-card">
        <h3>Highest Marks</h3>
        <p class="stat-number">{{ store.students[0]?.marks || 0 }}</p>
      </div>
      <div class="stat-card">
        <h3>Lowest Marks</h3>
        <p class="stat-number">{{ store.students[store.students.length - 1]?.marks || 0 }}</p>
      </div>
    </div>

    <div class="info">
      <h2>Features</h2>
      <ul>
        <li>View student rankings in a table format</li>
        <li>Sort by marks (highest to lowest or lowest to highest)</li>
        <li>Display student data in two different component views</li>
        <li>State management using Pinia store</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin: 2rem 0;
}

.stat-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stat-card h3 {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #3498db;
  margin: 0;
}

.info {
  margin-top: 2rem;
}

.info h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.info ul {
  list-style: none;
  padding: 0;
}

.info li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.info li:before {
  content: "✓";
  color: #27ae60;
  margin-right: 0.5rem;
}
</style>
