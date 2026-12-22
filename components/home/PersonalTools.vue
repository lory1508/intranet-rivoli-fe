<template>
  <div
    class="flex flex-col gap-2 p-4 rounded-lg"
    :class="{
      'bg-white border-2 border-zinc-800 ': isHighContrast,
      ' bg-zinc-100 shadow-zinc-300 shadow-md': !isHighContrast,
    }"
  >
    <CardTitle :icon="icon" :title="title" />
    <div class="flex flex-wrap items-stretch justify-center gap-1">
      <LoaderComponent v-if="loading" />
      <div
        v-for="tool in tools"
        v-else
        :key="tool.slug"
        class="flex flex-col items-center justify-start gap-1 p-2 transition-all duration-300 border bg-opacity-85 h-fit rounded-2xl hover:ring-2 hover:shadow-md hover:cursor-pointer"
        :class="{
          'bg-black hover:ring-zinc-800 border-zinc-600 text-white': isHighContrast,
          ' bg-red-100  hover:ring-primary border-primary text-primary': !isHighContrast,
        }"
        @click="goToTool(tool.href)"
      >
        <a
          :href="tool.href"
          target="_blank"
          class="flex flex-col h-full justify-center"
          @keypress.enter="goToTool(tool.href)"
        >
          <div class="w-full flex justify-center">
            <Icon :icon="tool.icon" height="36" />
          </div>
          <div
            class="font-semibold tracking-tighter text-center max-w-24"
            :class="{ 'text-lg': isLargeFont, 'text-xs': !isLargeFont }"
          >
            {{ tool.title }}
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { useAccessibilityStore } from "@/stores/accessibilityStore";
import LoaderComponent from "~/components/common/LoaderComponent.vue";
import CardTitle from "~/components/common/CardTitle.vue";

const accessibilityStore = useAccessibilityStore();
const isLargeFont = computed(() => accessibilityStore.isLargeFont);
const isHighContrast = computed(() => accessibilityStore.isHighContrast);

const props = defineProps({
  icon: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    default: "",
  },
  tools: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const goToTool = async (tool) => {
  await navigateTo(tool, { external: true, open: { target: "_blank" } });
};
</script>
