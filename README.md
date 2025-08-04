
Guia de referencias dos conteúdos aceitos no whatsApp:

https://developers.facebook.com/docs/whatsapp/on-premises/reference/messages


Guia API Blip:
https://docs.blip.ai/#introduction


# title
Tamanho máximo: 24 caracteres.
Não aceita '-'

# rows
Contém uma lista de linhas. Há um limite de 10 linhas em todas as seções.

Cada linha precisa ter um title (tamanho máximo de 24 caracteres) e um ID (tamanho máximo de 200 caracteres). É possível adicionar uma description (tamanho máximo de 72 caracteres), mas isso não é obrigatório.


//Enviar figurinhas:
{
"recipient_type": "individual",
"type": "sticker",
"sticker": {
"link": "https://img-06.stickers.cloud/packs/5df297e3-a7f0-44e0-a6d1-43bdb09b793c/webp/8709a42d-0579-4314-b659-9c2cdb979305.webp"
    }
}

