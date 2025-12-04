<template>
  <header class="bg-white flex justify-center">
    <div class="container">
      <!-- Top Utility Bar -->
      <div class="flex items-center justify-center px-4 py-2"></div>

      <!-- Main Navigation Bar -->
      <nav class=" flex items-center justify-between px-4">
        <!-- Mobile Logo -->
        <div class="flex items-center gap-2 text-blue-900 font-bold text-lg md:hidden">
          <i-mdi-home-roof class="w-8 h-8" />
          <span class="text-xl">HomePro</span>
        </div>

        <!-- Desktop Menu Links -->
        <div class="hidden md:flex items-center space-x-8 mx-auto h-full">
          <a
            href="#"
            class="nav-link font-medium text-blue-600 border-b-2 border-blue-600 flex items-center"
            >Home</a
          >
          <a
            href="#"
            class="nav-link font-medium text-gray-700 hover:text-blue-600 flex items-center"
            >About</a
          >
          <a
            href="#"
            class="nav-link font-medium text-gray-700 hover:text-blue-600 flex items-center"
            >Services</a
          >
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMenu"
          class="md:hidden p-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors "
          aria-label="Toggle navigation menu"
        >
          <i-mdi-menu class="w-6 h-6 text-gray-800" />
        </button>
      </nav>
    </div>

    <!-- Mobile Menu Dropdown -->
    <Transition name="slide-fade">
      <div v-if="isOpen" class="md:hidden w-full bg-white shadow-xl z-20">
        <a
          href="#"
          class="block px-6 py-3 text-gray-700 hover:bg-gray-50 border-l-4 border-blue-600 font-semibold"
          >Home</a
        >
        <a href="#" class="block px-6 py-3 text-gray-700 hover:bg-gray-50"
          >About</a
        >
        <a href="#" class="block px-6 py-3 text-gray-700 hover:bg-gray-50"
          >Services</a
        >
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref } from "vue";

const isOpen = ref(false);
const toggleMenu = () => (isOpen.value = !isOpen.value);
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease-out;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-5px);
  opacity: 0;
}

.nav-link {
  height: 100%;
}
</style>
