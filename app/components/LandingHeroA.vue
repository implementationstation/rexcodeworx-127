<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    headline?: string
    subline?: string
    primaryLabel?: string
  }>(),
  {
    eyebrow: 'Private domain inquiry',
    headline: 'This domain is not parked. It is being held deliberately.',
    subline:
      'Squaw-Valley.com is open for serious conversations. For acquisition interest, partnership discussion, or a direct private inquiry, leave a reply method and a short note.',
    primaryLabel: 'Start the conversation'
  }
)
</script>

<template>
  <section class="hero-shell">
    <v-container class="hero-container">
      <v-row align="center" class="hero-row">
        <v-col cols="12" md="7">
          <p class="eyebrow">
            {{ eyebrow }}
          </p>

          <h1>
            {{ headline }}
          </h1>

          <p class="subline">
            {{ subline }}
          </p>

          <div class="hero-actions">
            <v-btn
              color="primary"
              size="large"
              href="#inquiry"
            >
              {{ primaryLabel }}
            </v-btn>

            <span class="note">
              Private inquiry · serious conversations only
            </span>
          </div>
        </v-col>

        <v-col cols="12" md="5">
          <slot />
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.hero-shell {
  min-height: 100vh;
  display: grid;
  align-items: center;
  background:
    radial-gradient(
      circle at top right,
      rgba(44, 107, 143, 0.22),
      transparent 34rem
    ),
    linear-gradient(135deg, #fbfaf7 0%, #eaf4f8 100%);
}

.hero-container {
  padding-top: 4rem;
  padding-bottom: 4rem;
}

.hero-row {
  row-gap: 2rem;
}

.eyebrow {
  margin-bottom: 1rem;
  color: #2c6b8f;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h1 {
  max-width: 780px;
  color: #122033;
  font-size: clamp(2.4rem, 6vw, 5.6rem);
  line-height: 0.95;
  letter-spacing: -0.055em;
}

.subline {
  max-width: 640px;
  margin-top: 1.25rem;
  color: #4f5d66;
  font-size: 1.12rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin-top: 2rem;
}

.note {
  color: #4f5d66;
  font-size: 0.95rem;
}
</style>