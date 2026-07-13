import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useStudentStore = defineStore('students', () => {
  const students = ref([
    { id: 1, name: 'Mohil Bansal', marks: 100, rank: 1 },
    { id: 2, name: 'Diya Patel', marks: 96, rank: 2 },
    { id: 3, name: 'Vivaan Reddy', marks: 95, rank: 3 },
    { id: 4, name: 'Ananya Gupta', marks: 94, rank: 4 },
    { id: 5, name: 'Arjun Kumar', marks: 92, rank: 5 },
    { id: 6, name: 'Meera Singh', marks: 91, rank: 6 },
    { id: 7, name: 'Ishaan Verma', marks: 90, rank: 7 },
    { id: 8, name: 'Kavya Nair', marks: 89, rank: 8 },
    { id: 9, name: 'Aditya Rao', marks: 88, rank: 9 },
    { id: 10, name: 'Priya Menon', marks: 87, rank: 10 },
    { id: 11, name: 'Rohan Das', marks: 85, rank: 11 },
    { id: 12, name: 'Sneha Joshi', marks: 84, rank: 12 },
    { id: 13, name: 'Rahul Jain', marks: 83, rank: 13 },
    { id: 14, name: 'Neha Kapoor', marks: 82, rank: 14 },
    { id: 15, name: 'Karthik Iyer', marks: 80, rank: 15 },
    { id: 16, name: 'Pooja Mishra', marks: 79, rank: 16 },
    { id: 17, name: 'Nikhil Yadav', marks: 78, rank: 17 },
    { id: 18, name: 'Aisha Khan', marks: 77, rank: 18 },
    { id: 19, name: 'Harsh Agarwal', marks: 75, rank: 19 },
    { id: 20, name: 'Tanya Bhatia', marks: 74, rank: 20 },
    { id: 21, name: 'Akash Mishra', marks: 72, rank: 21 },
    { id: 22, name: 'Ritika Sen', marks: 71, rank: 22 },
    { id: 23, name: 'Mohit Arora', marks: 69, rank: 23 },
    { id: 24, name: 'Shreya Kulkarni', marks: 68, rank: 24 },
    { id: 25, name: 'Yash Malhotra', marks: 66, rank: 25 },
    { id: 26, name: 'Simran Kaur', marks: 65, rank: 26 },
    { id: 27, name: 'Dev Patel', marks: 63, rank: 27 },
    { id: 28, name: 'Riya Sharma', marks: 61, rank: 28 },
    { id: 29, name: 'Aman Gupta', marks: 59, rank: 29 },
    { id: 30, name: 'Zoya Khan', marks: 56, rank: 30 }
  ])

  const sortDirection = ref('desc')

  const sortedStudents = computed(() => {
    const sorted = [...students.value]
    if (sortDirection.value === 'desc') {
      sorted.sort((a, b) => b.marks - a.marks)
    } else {
      sorted.sort((a, b) => a.marks - b.marks)
    }
    return sorted
  })

  const currentSortLabel = computed(() => {
    return sortDirection.value === 'desc' ? 'Highest to Lowest' : 'Lowest to Highest'
  })

  function setSortDirection(direction) {
    sortDirection.value = direction
  }

  function toggleSort() {
    sortDirection.value = sortDirection.value === 'desc' ? 'asc' : 'desc'
  }

  return {
    students,
    sortDirection,
    sortedStudents,
    currentSortLabel,
    setSortDirection,
    toggleSort
  }
})
