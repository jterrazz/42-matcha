<template>
  <div>
    <div>
      <b>{{ type }}</b>
    </div>
    <div>{{ text }}</div>
  </div>
</template>

<script>
export default {
  name: "NotificationRow",
  props: {
    type: { type: String, default: "" },
    text: { type: String, default: "" }
  }
};
</script>
