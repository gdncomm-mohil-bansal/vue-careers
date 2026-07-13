<script setup>
import { useStudentStore } from '../stores/students'

const store = useStudentStore()

function sortByHighest() {
  store.setSortDirection('desc')
}

function sortByLowest() {
  store.setSortDirection('asc')
}

function getRankClass(rank) {
  if (rank === 1) return 'gold'
  if (rank === 2) return 'silver'
  if (rank === 3) return 'bronze'
  return ''
}
</script>

<template>
  <div class="student-list">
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

    <ul>
      <li
        v-for="student in store.sortedStudents"
        :key="student.id"
        :class="['student-item', getRankClass(student.rank)]"
      >
        <div class="rank-badge">
          {{ student.rank }}
        </div>
        <div class="student-info">
          <span class="student-name">{{ student.name }}</span>
          <span class="student-marks">{{ student.marks }} marks</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.student-list {
  overflow-y: auto;
  max-height: 500px;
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

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.student-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background: white;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.student-item:hover {
  transform: translateX(4px);
}

.rank-badge {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ecf0f1;
  border-radius: 50%;
  font-weight: bold;
  color: #2c3e50;
  margin-right: 1rem;
}

.student-item.gold .rank-badge {
  background: #f1c40f;
  color: #2c3e50;
}

.student-item.silver .rank-badge {
  background: #bdc3c7;
  color: #2c3e50;
}

.student-item.bronze .rank-badge {
  background: #cd7f32;
  color: white;
}

.student-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.student-name {
  font-weight: 500;
  color: #2c3e50;
}

.student-marks {
  font-size: 0.85rem;
  color: #7f8c8d;
}
</style>
