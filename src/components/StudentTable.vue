<script setup>
import { useStudentStore } from '../stores/students'

const store = useStudentStore()

function sortByHighest() {
  store.setSortDirection('desc')
}

function sortByLowest() {
  store.setSortDirection('asc')
}
</script>

<template>
  <div class="student-table">
    <div class="sort-controls">
      <button
        :class="{ active: store.sortDirection === 'desc' }"
        @click="sortByHighest"
      >
        Highest to Lowest ↓
      </button>
      <button
        :class="{ active: store.sortDirection === 'asc' }"
        @click="sortByLowest"
      >
        Lowest to Highest ↑
      </button>
    </div>

    <p class="current-sort">
      Current sorting: <strong>{{ store.currentSortLabel }}</strong>
    </p>

    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Student Name</th>
          <th>Marks</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="student in store.sortedStudents" :key="student.id">
          <td>{{ student.rank }}</td>
          <td>{{ student.name }}</td>
          <td>{{ student.marks }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.student-table {
  overflow-x: auto;
}

.sort-controls {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

button {
  padding: 0.5rem 1rem;
  border: 1px solid #3498db;
  background: white;
  color: #3498db;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

button:hover {
  background: #3498db;
  color: white;
}

button.active {
  background: #3498db;
  color: white;
}

.current-sort {
  margin-bottom: 1rem;
  color: #666;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

th, td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

th {
  background: #3498db;
  color: white;
  font-weight: 600;
}

tr:hover {
  background: #f5f5f5;
}

td:nth-child(3) {
  font-weight: bold;
  color: #2c3e50;
}
</style>
