<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Loader } from '@googlemaps/js-api-loader';
import { useSchoolsStore } from '../stores/schools';

const emit = defineEmits<{
  (e: 'select-school', id: string): void;
}>();

const mapContainer = ref<HTMLElement | null>(null);
const schoolsStore = useSchoolsStore();
let map: google.maps.Map | null = null;
let markers: google.maps.Marker[] = [];

onMounted(async () => {
  // Use a placeholder key or allow user to replace it. 
  // In a real scenario, this would be in .env
  const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY';

  const loader = new Loader({
    apiKey: GOOGLE_MAPS_API_KEY,
    version: 'weekly',
  });

  try {
    const { Map } = await loader.importLibrary('maps') as google.maps.MapsLibrary;
    const { Marker } = await loader.importLibrary('marker') as google.maps.MarkerLibrary;

    if (mapContainer.value) {
      // Default to Tokyo center
      map = new Map(mapContainer.value, {
        center: { lat: 35.6895, lng: 139.6917 },
        zoom: 11,
        disableDefaultUI: false,
      });

      // Add markers for all schools
      schoolsStore.schools.forEach(school => {
        const marker = new Marker({
          position: { lat: school.lat, lng: school.lng },
          map: map,
          title: school.name,
        });

        marker.addListener('click', () => {
          emit('select-school', school.id);
          // Optional: center map to school
          // map?.panTo({ lat: school.lat, lng: school.lng });
        });

        markers.push(marker);
      });
    }
  } catch (error) {
    console.error('Error loading Google Maps:', error);
  }
});
</script>

<template>
  <div class="h-100 w-100 position-relative">
    <div ref="mapContainer" class="h-100 w-100"></div>
    <div v-if="!mapContainer" class="position-absolute top-50 start-50 translate-middle">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ensure map container takes full height */
</style>
