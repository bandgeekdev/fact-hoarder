<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
</script>

<template>
  <div>
    <!--Mobile navbar-->
    <div class="sm:hidden px-4 py-2 bg-amber-500">
      <div>
        <!--Button toggles hamburger when menu is closed and x when menu is open-->
        <button @click="isOpen = !isOpen" class="cursor-pointer">
          <svg
            :class="isOpen ? 'hidden' : ''"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
          <svg
            :class="isOpen ? '' : 'hidden'"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </button>
      </div>
      <nav :class="isOpen ? 'block' : 'hidden'">
        <a href="#" class="block">logo</a>
        <ul :class="isOpen ? 'block' : 'hidden'">
          <li><a href="#">View Categories</a></li>
          <li><a href="#">Report Bugs</a></li>
          <li><a href="#">How do I play?</a></li>
        </ul>
      </nav>
    </div>
    <!--Desktop navbar-->
    <div class="hidden sm:block px-4 py-2 bg-amber-500">
      <div class="flex gap-x-4">
        <a href="#" class="">logo</a>
        <a href="#">View Categories</a>
        <a href="#">Report Bugs</a>
        <a href="#">How do I play?</a>
      </div>
    </div>
  </div>
</template>
