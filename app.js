const app = Vue.createApp({
  data() {
    return {
      counter: 10,
      name: "",
      //fullname: "",
      lastName: "",
    };
  },
  watch: {
    counter(value) {
      if (value > 50) {
        const that = this;
        setTimeout(() => {
          that.counter =  0;
        }, 2000);
      }
    }
    // name(value) {
    //   this.fullname = (value == "") ? "" :  value + " " + this.lastName;
    // },
    // lastName(value) {
    //   this.fullname = (value == "") ? "" : this.name + " " + value;
    // }
  },
  computed: {
    fullname() {
      console.log("output Name ...");
      return (this.name == "" && this.lastName == "") ? "" : this.name + " " + this.lastName;
    }
  },
  methods: {
    add(num) {
      this.counter = this.counter + num;
    },
    reduce(num) {
      this.counter = this.counter - num;
    },
    resetInput() {
      this.name = "";
      this.lastName = "";
    },
  }
});

app.mount('#events');
