<template>
  <!-- <NSpace
    vertical
    size="small"
    class="transition-all duration-300"
    :class="{
      'text-xl': isLargeFont,
      'bg-white text-black': isHighContrast,
      'bg-gradient-to-br from-neutral-200 to-neutral-300': !isHighContrast,
    }"
  > -->
  <div
    class="transition-all duration-300"
    :class="{
      'text-xl': isLargeFont,
      'bg-white text-black': isHighContrast,
      'bg-gradient-to-br from-neutral-200 to-neutral-300': !isHighContrast,
    }"
  >
    <div class="flex flex-row min-h-screen px-2 pt-2">
      <div class="fixed flex h-full pb-4">
        <div
          class="text-white transition-all duration-300 rounded-2xl"
          :class="{
            'w-24': collapsed,
            'w-72': !collapsed,
            'bg-black text-white': isHighContrast,
            'bg-primary shadow-zinc-300 shadow-lg': !isHighContrast,
          }"
          @update:collapsed="updateCollapsed"
        >
          <div class="flex flex-col justify-between h-full p-6">
            <div
              class="flex flex-col h-full overflow-y-scroll grow no-scrollbar"
            >
              <div
                class="flex flex-row items-center gap-4 hover:cursor-pointer"
                @click="goto('/')"
              >
                <img
                  :src="websiteIdentity.logo.img"
                  :alt="websiteIdentity.logo.alt"
                  width="50"
                />
                <div v-if="showLabels" class="flex flex-col">
                  <div class="text-2xl font-bold">
                    {{ websiteIdentity.name }}
                  </div>
                  <div class="pt-2 font-semibold">
                    Rivoli, {{ formattedToday }}
                  </div>
                </div>
              </div>
              <NDivider />
              <div class="flex flex-col gap-1">
                <!-- MENU -->
                <div
                  v-for="menuItem in menu"
                  :key="menuItem.path"
                  class="items-center justify-center px-2 py-1 cursor-pointer"
                  :class="{
                    'text-primary bg-white rounded-md font-semibold':
                      active === menuItem.path &&
                      !menuItem?.submenu &&
                      !isHighContrast,
                    'text-black bg-white rounded-md font-semibold':
                      active === menuItem.path &&
                      !menuItem?.submenu &&
                      isHighContrast,
                    'w-fit': collapsed,
                  }"
                >
                  <div class="flex flex-row items-center gap-2">
                    <!-- Full Menu -->
                    <div
                      v-if="showLabels"
                      class="flex flex-row items-center w-full gap-2"
                    >
                      <NCollapse
                        v-if="menuItem.submenu"
                        arrow-placement="right"
                        class="w-full"
                        :accordion="true"
                        :expanded-names="subMenusCollapsed"
                      >
                        <template #arrow>
                          <Icon
                            icon="solar:alt-arrow-right-bold"
                            class="text-white"
                            height="24"
                            @click="expandMenu(menuItem.title)"
                          />
                        </template>
                        <NCollapseItem :name="menuItem.title">
                          <template #header>
                            <div
                              class="flex flex-row items-center w-full gap-2 text-white"
                              @click="expandMenu(menuItem.title)"
                            >
                              <Icon :icon="menuItem.icon" height="28" />
                              <div
                                class="text-base transition-all duration-300 hover:font-semibold"
                                :class="{
                                  'text-xl': isLargeFont,
                                  'bg-black text-white': isHighContrast,
                                }"
                              >
                                {{ menuItem.title }}
                              </div>
                            </div>
                          </template>
                          <div class="flex flex-col gap-1 hover:cursor-default">
                            <div
                              v-for="subMenuItem in menuItem.submenu"
                              :key="subMenuItem.path"
                              class="w-full"
                            >
                              <div
                                class="pl-2 transition-all duration-300 hover:cursor-pointer hover:font-semibold"
                                :class="{
                                  'text-primary bg-white rounded-md font-semibold':
                                    active === subMenuItem.path,
                                  'text-white': active !== subMenuItem.path,
                                  'text-xl': isLargeFont,
                                  'bg-black text-white': isHighContrast,
                                }"
                                @click="goto(subMenuItem.path)"
                              >
                                {{ subMenuItem.title }}
                              </div>
                            </div>
                          </div>
                        </NCollapseItem>
                      </NCollapse>
                      <div
                        v-else
                        class="flex flex-row items-center w-full gap-2"
                        @click="goto(menuItem.path)"
                      >
                        <Icon :icon="menuItem.icon" height="28" />
                        <div
                          class="text-base transition-all duration-300 hover:font-semibold"
                          :class="{ 'text-xl': isLargeFont }"
                        >
                          {{ menuItem.title }}
                        </div>
                      </div>
                    </div>

                    <!-- Collapsed Menu -->
                    <NTooltip v-else placement="right" trigger="hover">
                      <template #trigger>
                        <Icon
                          :icon="menuItem.icon"
                          height="28"
                          @click="goto(menuItem.path)"
                        />
                      </template>
                      <div>
                        {{ menuItem.title }}
                      </div>
                    </NTooltip>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex flex-col gap-2 mt-4">
              <div
                v-if="authStore.isAuthenticated"
                class="flex flex-row items-center justify-center gap-2 mb-2 text-base font-semibold text-white"
              >
                <Icon icon="solar:user-circle-bold" height="28" />
                <div>{{ authStore.user?.displayName }}</div>
              </div>
            </div>
            <Button
              color="white"
              :icon="
                authStore.isAuthenticated ? 'solar:logout-bold' : (
                  'solar:login-bold'
                )
              "
              :title="authStore.isAuthenticated ? 'Logout' : 'Login'"
              :show-labels="showLabels"
              show-tooltip
              class="mb-2"
              @click="
                authStore.isAuthenticated ?
                  authStore.logout()
                : (showLoginModal = true)
              "
            />
            <Button
              color="white"
              icon="solar:accessibility-line-duotone"
              title="Accessibilità"
              :show-labels="showLabels"
              show-tooltip
              @click="showA11yModal = true"
            />
            <div v-if="showLabels" class="flex flex-col mt-4 text-xs h-fit">
              <div class="hidden">
                <div class="flex flex-wrap">
                  {{ footer.title }}
                  {{ footer.address }}
                </div>
                <div>{{ footer.phone.label }} {{ footer.phone.number }}</div>
                <div>{{ footer.fax.label }} {{ footer.fax.number }}</div>
                <div>{{ footer.cf.label }} {{ footer.cf.number }}</div>
              </div>
              <div class="flex flex-col gap-1 text-xs font-semibold text-white">
                Piattaforma realizzata da:<br />
                <a
                  href="https://www.comune.rivoli.to.it/Amministrazione/Uffici/Servizio-Sistemi-informativi-e-archivistici"
                  target="_blank"
                  class="!text-white"
                >
                  {{ footer.author }} -
                  {{ footer.title }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="flex flex-row w-full overflow-x-hidden"
        :class="{
          'ml-24': collapsed,
          'ml-72': !collapsed,
        }"
      >
        <div class="absolute flex items-center -ml-5 top-1/2">
          <Icon
            icon="solar:alt-arrow-right-linear"
            height="36"
            class="fixed z-40 transition-all duration-500 ease-in-out bg-white border-2 rounded-full cursor-pointer"
            :class="{
              'scale-x-[-1]': !collapsed,
              'text-primary border-primary': !isHighContrast,
              'text-black border-black': isHighContrast,
            }"
            @click="collapseSidebar"
          />
        </div>
        <div class="w-full h-auto px-2 pb-4 pr-10 ml-8">
          <NuxtPage />
          <NBackTop />
        </div>
      </div>
    </div>
    <NModal v-model:show="showA11yModal">
      <NCard
        style="width: 600px"
        title="Impostazioni accessibilità"
        :bordered="true"
        size="huge"
        role="dialog"
        aria-modal="true"
      >
        <div
          class="flex flex-row justify-between w-full gap-12 text-lg text-black"
        >
          <div class="flex flex-col gap-1">
            <NButton
              strong
              secondary
              size="large"
              round
              class="transition-all duration-300 hover:ring-2 ring-black"
              @click="toggleLargeFont"
            >
              <div class="flex flex-row items-center gap-2">
                <Icon
                  icon="fluent:text-font-20-filled"
                  height="28"
                  class="text-black"
                />
                <div class="text-lg text-black">Dimensione testo</div>
              </div>
            </NButton>
            <span>Aumenta la dimensione del testo</span>
          </div>
          <div class="flex flex-col gap-1">
            <NButton
              strong
              secondary
              size="large"
              round
              class="transition-all duration-300 hover:ring-2 ring-black"
              @click="toggleHighContrast"
            >
              <div class="flex flex-row items-center gap-2">
                <Icon
                  icon="fluent-mdl2:contrast"
                  height="28"
                  class="text-black"
                />
                <div class="text-lg text-black">Alto contrasto</div>
              </div>
            </NButton>
            <span> Attiva l'alto contrasto per una migliore leggibilità </span>
          </div>
        </div>
        <template #footer>
          <Button
            title="Chiudi"
            color="darkGray"
            @clicked="showA11yModal = false"
          />
        </template>
      </NCard>
    </NModal>
    <NModal v-model:show="showLoginModal">
      <NCard
        style="width: 600px"
        title="Login"
        :bordered="true"
        size="huge"
        role="dialog"
        aria-modal="true"
      >
        <div class="flex flex-col gap-2">
          <div
            class="flex flex-col justify-between w-full gap-1 mb-4 text-lg text-black"
          >
            <div class="w-fit">Nome utente</div>
            <n-input
              v-model:value="loginForm.username"
              placeholder="Nome utente"
              type="text"
              clearable
              @keypress.enter="login"
            />
          </div>
          <div
            class="flex flex-col justify-between w-full gap-1 text-lg text-black"
          >
            <div class="w-fit">Password</div>
            <n-input
              v-model:value="loginForm.password"
              placeholder="Password"
              type="password"
              clearable
              @keypress.enter="login"
            />
          </div>
          <div v-if="authStore.error" class="text-red-500">
            {{ authStore.error }}
          </div>
        </div>
        <template #footer>
          <div class="flex flex-row justify-end gap-2">
            <Button
              title="Login"
              color="primary"
              class="text-white bg-primary hover:bg-opacity-80"
              @clicked="login"
            />
            <Button title="Chiudi" color="darkGray" @clicked="closeModal" />
          </div>
        </template>
      </NCard>
    </NModal>
  </div>
  <!-- </NSpace> -->
</template>

<script setup>
  // components

  import { menu, websiteIdentity } from "~/utils/staticData/menu.js";
  import {
    NCollapse,
    NCollapseItem,
    NTooltip,
    NDivider,
    NBackTop,
    NButton,
  } from "naive-ui";
  import { Icon } from "@iconify/vue";
  import { useAccessibilityStore } from "@/stores/accessibilityStore";
  import { useHead } from "#imports";
  import { delay } from "~/utils/index.js";
  import { useAuthStore } from "~/stores/auth";
  import Button from "~/components/common/Button.vue";

  const router = useRouter();
  const route = useRoute();
  const authStore = useAuthStore();

  // A11y
  const accessibilityStore = useAccessibilityStore();
  const isLargeFont = computed(() => accessibilityStore.isLargeFont);
  const isHighContrast = computed(() => accessibilityStore.isHighContrast);
  const largeFont = ref(isLargeFont.value);
  const highContrast = ref(isHighContrast.value);

  const showA11yModal = ref(false);
  const showLoginModal = ref(false);

  const loginForm = ref({
    username: "",
    password: "",
  });

  const subMenusCollapsed = ref([]);
  const collapsed = ref(false);
  const showLabels = ref(true);
  const footer = ref(websiteIdentity.footer);
  const active = ref(route.path);
  const formattedToday = ref(new Date().toLocaleDateString("it-IT"));
  const pageTitle = computed(() =>
    route.path
      .split("/")
      .at(-1)
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
  );

  watch(
    () => route.path,
    () => {
      active.value = route.path;
      const tmpPath = route.path.split("/").splice(1);
      const menuItem = menu.find((item) => item.path === `/${tmpPath[0]}`);
      if (menuItem?.submenu) {
        subMenusCollapsed.value.push(menuItem.title);
      }
    },
  );

  watch(
    () => largeFont.value,
    () => {
      accessibilityStore.toggleFontSize();
    },
  );

  watch(
    () => highContrast.value,
    () => {
      accessibilityStore.toggleContrast();
    },
  );

  const toggleLargeFont = () => {
    accessibilityStore.toggleFontSize();
  };
  const toggleHighContrast = async () => {
    accessibilityStore.toggleContrast();
  };

  useHead({
    title: pageTitle,
  });

  const closeModal = () => {
    loginForm.value.username = "";
    loginForm.value.password = "";
    showLoginModal.value = false;
  };

  const login = async () => {
    try {
      await authStore.login(loginForm.value.username, loginForm.value.password);
      if (authStore.isAuthenticated) closeModal();
    } catch (error) {
      console.error(error);
    }
  };

  const collapseSidebar = async () => {
    collapsed.value = !collapsed.value;
    if (!collapsed.value) {
      await delay(200);
    }
    showLabels.value = !showLabels.value;
  };

  const expandMenu = (title) => {
    if (subMenusCollapsed.value.includes(title)) {
      subMenusCollapsed.value = subMenusCollapsed.value.filter(
        (item) => item !== title,
      );
    } else {
      subMenusCollapsed.value.push(title);
    }
  };

  const goto = (path) => {
    subMenusCollapsed.value = [];
    router.push(path);
  };

  const updateCollapsed = (value) => {
    collapsed.value = value;
  };

  // Toggle accessibility features

  onMounted(() => {
    accessibilityStore.initializePreferences();
  });
</script>
