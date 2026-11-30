// Q1: Set a time-based greeting when the page is ready.
$(function () {
  const hour = new Date().getHours();
  let greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  $("#greeting").text(`${greeting}! Welcome to our website.`);
  const quotes = [
    "Small steps every day lead to big results.",
    "Believe you can and you're halfway there.",
    "Make today count!",
    "Your effort today builds your tomorrow.",
    "Keep learning, keep growing."
  ];
  $("#changeGreeting").on("click", function () {
    // Pick a motivational quote randomly and replace the greeting text.
    $("#greeting").text(quotes[Math.floor(Math.random() * quotes.length)]);
  });
  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
    $(this).text($("#welcomeMessage").is(":visible") ? "Hide Welcome Message" : "Show Welcome Message");
  });
  $("#greetingAlert").on("click", function () {
    alert($("#greeting").text());
  });
});
