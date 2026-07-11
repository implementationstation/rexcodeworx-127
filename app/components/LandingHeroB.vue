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
    headline: 'A direct domain with a name people already recognize.',
    subline:
      'Squaw-Valley.com is being held for serious acquisition interest, partnership discussion, or direct private inquiry.',
    primaryLabel: 'Open a private conversation'
  }
)
</script>

<template>
  <section class="hero-b">
    <v-container class="hero-container">
      <v-row align="center" class="hero-row">
        <v-col cols="12" md="7">
          <v-chip
            class="mb-5"
            color="primary"
            variant="tonal"
          >
            {{ eyebrow }}
          </v-chip>

          <h1>
            {{ headline }}
          </h1>

          <p class="subline">
            {{ subline }}
          </p>

          <div class="actions">
            <v-btn
              color="primary"
              size="x-large"
              rounded="lg"
              href="#inquiry"
            >
              {{ primaryLabel }}
            </v-btn>

            <v-btn
              class="context-btn"
              variant="text"
              href="#details"
            >
              View context
            </v-btn>
          </div>
        </v-col>

        <v-col cols="12" md="5">
          <div class="right-stack">
            <v-card
              class="proof-card"
              rounded="xl"
              elevation="8"
            >
              <v-card-title class="text-h5 font-weight-bold">
                Domain signal
              </v-card-title>

              <v-card-subtitle>
                Clean inquiry path. No marketplace clutter.
              </v-card-subtitle>

              <v-divider class="my-4" />

              <v-list
                density="compact"
                bg-color="transparent"
              >
                <v-list-item title="Direct geographic recognition" />
                <v-list-item title="Private acquisition conversation" />
                <v-list-item title="Simple reply-method intake" />
              </v-list>
            </v-card>

            <slot />
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.hero-b {
  min-height: 100vh;
  display: grid;
  align-items: center;
  background:
    linear-gradient(90deg, rgba(18, 32, 51, 0.95), rgba(18, 32, 51, 0.8)),
    linear-gradient(135deg, #122033, #2c6b8f);
}

.hero-container {
  padding-top: 4rem;
  padding-bottom: 4rem;
}

.hero-row {
  row-gap: 2rem;
}

h1 {
  max-width: 780px;
  color: #fbfaf7;
  font-size: clamp(2.6rem, 6vw, 5.7rem);
  line-height: 0.92;
  letter-spacing: -0.06em;
}

.subline {
  max-width: 640px;
  margin-top: 1.3rem;
  color: rgba(251, 250, 247, 0.84);
  font-size: 1.12rem;
  line-height: 1.7;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin-top: 2rem;
}

.context-btn {
  color: rgba(251, 250, 247, 0.78);
}

.right-stack {
  display: grid;
  gap: 1.25rem;
}

.proof-card {
  padding: 0.75rem;
  background: rgba(251, 250, 247, 0.95);
  border: 1px solid rgba(185, 139, 69, 0.32);
}
</style>