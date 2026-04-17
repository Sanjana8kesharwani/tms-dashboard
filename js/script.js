$(document).ready(function () {

  // 🔹 Sidebar Active Toggle 
  $(".sidebar-icon").click(function () {
    $(".sidebar-icon").removeClass("active");
    $(this).addClass("active");
  });

  // 🔹 Counter Animation 
  $(".stat-value").each(function () {
    let $this = $(this);
    let countTo = parseInt($this.text());

    $({ countNum: 0 }).animate(
      { countNum: countTo },
      {
        duration: 1000,
        easing: "swing",
        step: function () {
          $this.text(Math.floor(this.countNum));
        },
        complete: function () {
          $this.text(this.countNum);
        }
      }
    );
  });

});