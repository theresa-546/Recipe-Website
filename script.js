$(document).ready(function(){
  $('.box').click(function(){
    $('.form').toggle(800);
    $('#suggestionBoxText').toggle(500);
    $(this).css('background-color','#003049');
  });
});

