$(function() {  
    $('#restore').hide();

 $("#transform").on("click", function () {
    // ALL your transformation code goes here

    $("h1").text("The Butterfly");
    $("#p1").html("This is a <strong>butterfly</strong> in its natural habitat:");
    $("img").attr("src", "https://www.kasandbox.org/programming-images/animals/butterfly_monarch.png");
    $("#p1").css("background-color", "yellow");


     let facts = $("<ul></ul>")
            .append('<li><a href=\"https://www.clearwaterbutterfly.com/blog/40-fun-facts-about-butterflies/?srsltid=AfmBOoqtidt1CQ0pZHWM_RejCjBJaPnNG2oj3tYCyxzvFjFuFJQPTXr4\" target=\"_blank\" rel=\"noopener noreferrer\">There are over 20,000 species of butterflies.</a></li>')
            .append('<li><a href=\"https://blogs.sandiegozoo.org/2015/03/15/19-fascinating-butterfly-facts/\" target=\"_blank\" rel=\"noopener noreferrer\">Butterflies can see ultraviolet colors.</a></li>')
            .append('<li><a href=\"https://pasquesi.com/fun-facts-about-butterflies/\" target=\"_blank\" rel=\"noopener noreferrer\">Butterflies live only a few weeks.</a></li>')
            .append('<li><a href=\"https://www.clearwaterbutterfly.com/blog/40-fun-facts-about-butterflies/?srsltid=AfmBOoqtidt1CQ0pZHWM_RejCjBJaPnNG2oj3tYCyxzvFjFuFJQPTXr4\" target=\"_blank\" rel=\"noopener noreferrer\">A group of butterflies is called a flutter.</a></li>')
            .append('<li><a href=\"https://www.clearwaterbutterfly.com/blog/40-fun-facts-about-butterflies/?srsltid=AfmBOoqtidt1CQ0pZHWM_RejCjBJaPnNG2oj3tYCyxzvFjFuFJQPTXr4\" target=\"_blank\" rel=\"noopener noreferrer\">Butterflies have exoskeletons.</a></li>')
            .append('<li><a href=\"https://pasquesi.com/fun-facts-about-butterflies/\" target=\"_blank\" rel=\"noopener noreferrer\">Butterflies taste with their feet.</a></li>');
            
    facts.addClass("result");
    $("body").append(facts);
$("#mainLink")
    .attr("href", "https://en.wikipedia.org/wiki/Butterfly")
    .text("Butterfly");


     $("#transform").hide();
        $("#restore").show();
});
    $("#restore").on('click', function() {
        location.reload(true); 
    }); 

});