<script setup lang="ts">
const step = ref(1)
const method = ref<'Email' | 'Phone'>('Email')
const replyTo = ref('')
const message = ref('')
const submitted = ref(false)

const replyLabel = computed(() =>
  method.value === 'Phone' ? 'Phone number' : 'Email address'
)

const canContinue = computed(() => replyTo.value.trim().length > 0)
const canSubmit = computed(() => message.value.trim().length >= 10)

function submitInquiry() {
  if (!canSubmit.value) return

  // Variant C: guided local-only proof.
  // Later this becomes a POST to /api/contact.
  console.log({
    method: method.value,
    replyTo: replyTo.value,
    message: message.value
  })

  submitted.value = true
}
</script>

<template>
  <v-card
    id="inquiry"
    class="inquiry-card-c"
    rounded="xl"
    elevation="12"
  >
    <v-card-title class="text-h5 font-weight-black">
      Private note
    </v-card-title>

    <v-card-subtitle>
      Two quick steps. No account. No nonsense.
    </v-card-subtitle>

    <v-card-text>
      <v-alert
        v-if="submitted"
        type="success"
        variant="tonal"
        class="mb-4"
      >
        Note captured locally. Real delivery gets wired next.
      </v-alert>

      <v-stepper
        v-model="step"
        :items="['Reply', 'Message']"
        hide-actions
        flat
      >
        <template #item.1>
          <v-select
            v-model="method"
            :items="['Email', 'Phone']"
            label="Preferred reply method"
            variant="outlined"
          />

          <v-text-field
            v-model="replyTo"
            :label="replyLabel"
            :type="method === 'Phone' ? 'tel' : 'email'"
            variant="outlined"
          />

          <v-btn
            color="primary"
            size="large"
            block
            :disabled="!canContinue"
            @click="step = 2"
          >
            Continue
          </v-btn>
        </template>

        <template #item.2>
          <v-textarea
            v-model="message"
            label="Leave a short note"
            rows="5"
            auto-grow
            variant="outlined"
          />

          <div class="button-row">
            <v-btn
              variant="text"
              @click="step = 1"
            >
              Back
            </v-btn>

            <v-btn
              color="primary"
              :disabled="!canSubmit"
              @click="submitInquiry"
            >
              Send note
            </v-btn>
          </div>
        </template>
      </v-stepper>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.inquiry-card-c {
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(18, 32, 51, 0.12);
  backdrop-filter: blur(14px);
}

.button-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
</style>