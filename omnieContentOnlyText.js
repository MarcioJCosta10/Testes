function run(contactSource) {
  let textMessage ="✨ Uma dica:\nCaso precise retornar basta digitar a palavra *voltar*  😉"

  let listMessage = {
    whatsapp: textMessage,
    instagram: replaceAll(replaceAll(textMessage, "_", ""), "*", ""),
    facebook: replaceAll(replaceAll(textMessage, "_", ""), "*", ""),
    blipchat: changeUnderLine(changeAsterisk(textMessage)),
  }

  return listMessage[contactSource]
}

function replaceAll(text, value, replacer) {
  while (text.includes(value)) {
    text = text.replace(value, replacer)
  }
  return text
}
function changeAsterisk(texto) {
  return texto.replace(/\*(.*?)\*/g, "<b>$1</b>")
}

function changeUnderLine(textEdit) {
  let count = 0
  return textEdit.replace(/\_/g, function (match) {
    count++
    return count % 2 === 1 ? "<i>" : "</i>"
  })
}
