function kirimPesan() 
{
    var box = document.getElementById("chat-box");
    var input = document.getElementById("sendMsg");
    if (input.value.trim() !== "")
    {
        box.value += "\n" + input.value;
        input.value = "";
    }
}