<template>
  <div class="position-relative">
    <div v-if="count" class="badge position-absolute" :style="style">
      {{ count }}
    </div>
    <slot />
  </div>
</template>

<script>
export default {
  name: "MatchaBadge",
  props: {
    count: { type: Number, default: 0 },
    padding: { type: Number, default: 0 }
  },
  computed: {
    style: function () {
      return {
        top: -this.padding + "px",
        right: -this.padding + "px"
      };
    }
  }
};
</script>

<style>
.badge {
  background: #f73859;
  color: white;
  font-size: 0.81rem !important;
  padding: 4px !important;
}
</style>
