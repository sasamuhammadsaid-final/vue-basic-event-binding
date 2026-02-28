const app = Vue.createApp({
  data() {
    return {
      counter: 10,
      name: "",
    };
  },
  computed: {
    fullName() {
      console.log("output Name ...");
      return (this.name == "") ? "" : this.name + " " + "Muhammad Said";
    }
  },
  methods: {
    setName(event) {
      this.name = event.target.value;
    },
    add(num) {
      this.counter = this.counter + num;
    },
    reduce(num) {
      this.counter = this.counter - num;
    },
    resetInput() {
      this.name = "";
    },
    outputName() {
      console.log("output Name ...");
      return (this.name == "") ? "" : this.name + " " + "Muhammad Said";
    }
  }
});

app.mount('#events');
