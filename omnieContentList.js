function run(contactSource) {

	try {

		let text = "Poderia me contar como você conheceu a *_NMultifibra?_* 🚀"
		let textHeaderTemplateWA = "{{contact.name}}"
		let textActionButtonWA = "📖 Opções:"
		let textSectionsTitleWA = "Nossos canais:"
		let mimeType = contactSource == "whatsapp" ? "application/json" : "application/vnd.lime.select+json"

		let optDefault = [
			{
				"id": "ID 1.1",
				"title": "Redes Sociais",
				"description": "Instagram, Facebook, etc. 🌐"
			},
			{
				"id": "ID 1.2",
				"title": "Pesquisa no Google",
				"description": "Resultados organicos ou pagos. 🔎"
			},
			{
				"id": "ID 1.3",
				"title": "Recomendação",
				"description": "Amigo, Familiar. 👥"
			},
			{
				"id": "ID 1.4",
				"title": "E-mail Promocional",
				"description": "Recebeu um email da NMultifibra. ✉"
			},
			{
				"id": "ID 1.5",
				"title": "Anuncio Online",
				"description": "Google Ads, Facebook Ads, etc. 💻"
			},
			{
				"id": "ID 1.6",
				"title": "Parceiros",
				"description": "Empresas ou Instituições recomendaram. 🤝"
			},
			{
				"id": "ID 1.7",
				"title": "Outro Canal",
				"description": "Outro local de divulgação. ❓"
			}
		]

		let textBody = {
			"whatsapp": text,
			"instagram": replaceAll(replaceAll(textMessage, "_", ""), "*", ""),
			"facebook": replaceAll(replaceAll(textMessage, "_", ""), "*", ""),
			"blipchat": changeUnderLine(changeAsterisk(text)),
		}

		const optTemplate = []

		for (item in optDefault) {
			optTemplate.push(
				{
					"index": item,
					"text": optDefault[item].title,
					"previewText": optDefault[item].title
				}
			)
		}

		let listTemplate = {
			"whatsapp": {
				"recipient_type": "individual",
				"type": "interactive",
				"interactive": {
					"type": "list",
					"header": {
						"type": "text",
						"text": textHeaderTemplateWA
					},
					"body": {
						"text": textBody[contactSource],
					},
					"action": {
						"button": textActionButtonWA,
						"sections": [
							{
								"title": textSectionsTitleWA,
								"rows": optDefault
							}
						]
					}
				}
			},
			"instagram": {
				"scope": "immediate",
				"text": textBody[contactSource],
				"options": optTemplate,
				"limitMenu": false
			},
			"facebook": {
				"scope": "immediate",
				"text": textBody[contactSource],
				"options": optTemplate,
				"limitMenu": false
			},
			"blipchat": {
				"text": textBody[contactSource],
				"options": optTemplate,
				"limitMenu": false
			}
		}

		return { "messageDynamic": listTemplate[contactSource], "mimeType": mimeType }

	} catch (e) { return false }

}

function replaceAll(text, value, replacer) {
	while (text.includes(value)) {
		text = text.replace(value, replacer)
	}
	return text
}

function changeAsterisk(texto) {
    return texto.replace(/\*(.*?)\*/g, '<b>$1</b>')
  }

  function changeUnderLine(textEdit) {
    let count = 0;
    return textEdit.replace(/\_/g, function (match) {
      count++
      return count % 2 === 1 ? "<i>" : "</i>"
    })
  }