document.getElementById("button1").addEventListener("click", function () {
      console.log("Button clicked!");

      setTimeout(function () {
        alert("Welcome");
      }, 2000);
    });


    setInterval(function () {
      console.log("Hello");
    }, 1000);


    document.getElementById("button2").addEventListener("click", function () {
      document.body.style.backgroundColor =
        document.body.style.backgroundColor === "green"
          ? "white"
          : "green";
    });