// Lesson content. Each item: [Spanish, English]
// Lessons marked review:true are MRI / work phrases that still need Otis to check.
window.LESSONS = [
  { id: "greet", title: "Greetings", icon: "👋", items: [
    ["Hola", "Hello"],
    ["Buenos días", "Good morning"],
    ["Buenas tardes", "Good afternoon"],
    ["Buenas noches", "Good evening / Good night"],
    ["¿Cómo está?", "How are you? (polite)"],
    ["Bien, gracias", "Fine, thanks"],
    ["¿Y usted?", "And you? (polite)"],
    ["Me llamo Otis", "My name is Otis"],
    ["Mucho gusto", "Nice to meet you"],
    ["Hasta luego", "See you later"],
    ["Adiós", "Goodbye"]
  ]},
  { id: "polite", title: "Polite words", icon: "🙏", items: [
    ["Por favor", "Please"],
    ["Gracias", "Thank you"],
    ["De nada", "You're welcome"],
    ["Perdón", "Excuse me / Pardon"],
    ["Lo siento", "I'm sorry"],
    ["Sí", "Yes"],
    ["No", "No"],
    ["No entiendo", "I don't understand"],
    ["Más despacio, por favor", "Slower, please"],
    ["¿Habla inglés?", "Do you speak English?"]
  ]},
  { id: "num1", title: "Numbers 1 to 10", icon: "🔢", items: [
    ["uno", "one"], ["dos", "two"], ["tres", "three"], ["cuatro", "four"],
    ["cinco", "five"], ["seis", "six"], ["siete", "seven"], ["ocho", "eight"],
    ["nueve", "nine"], ["diez", "ten"]
  ]},
  { id: "num2", title: "Bigger numbers", icon: "💯", items: [
    ["once", "eleven"], ["doce", "twelve"], ["quince", "fifteen"],
    ["veinte", "twenty"], ["treinta", "thirty"], ["cuarenta", "forty"],
    ["cincuenta", "fifty"], ["cien", "one hundred"], ["mil", "one thousand"]
  ]},
  { id: "days", title: "Days and time", icon: "📅", items: [
    ["lunes", "Monday"], ["martes", "Tuesday"], ["miércoles", "Wednesday"],
    ["jueves", "Thursday"], ["viernes", "Friday"], ["sábado", "Saturday"],
    ["domingo", "Sunday"], ["hoy", "today"], ["mañana", "tomorrow"],
    ["ayer", "yesterday"], ["¿Qué hora es?", "What time is it?"],
    ["Son las tres", "It's three o'clock"]
  ]},
  { id: "food", title: "Food and drink", icon: "🌮", items: [
    ["el agua", "water"], ["el café", "coffee"], ["la cerveza", "beer"],
    ["el pan", "bread"], ["el pollo", "chicken"], ["la carne", "meat / beef"],
    ["el pescado", "fish"], ["los frijoles", "beans"], ["el arroz", "rice"],
    ["Quisiera...", "I would like..."], ["Tengo hambre", "I'm hungry"],
    ["La cuenta, por favor", "The check, please"]
  ]},
  { id: "dir", title: "Directions", icon: "🧭", items: [
    ["¿Dónde está...?", "Where is...?"], ["el baño", "the bathroom"],
    ["a la derecha", "to the right"], ["a la izquierda", "to the left"],
    ["derecho", "straight ahead"], ["cerca", "near"], ["lejos", "far"],
    ["aquí", "here"], ["allí", "there"], ["la calle", "the street"]
  ]},
  { id: "travel", title: "Travel", icon: "✈️", items: [
    ["el aeropuerto", "the airport"], ["el hotel", "the hotel"],
    ["el carro", "the car"], ["la gasolinera", "the gas station"],
    ["el boleto", "the ticket"], ["la maleta", "the suitcase"],
    ["¿Cuánto cuesta?", "How much does it cost?"],
    ["Voy a Phoenix", "I'm going to Phoenix"], ["el mapa", "the map"]
  ]},
  { id: "home", title: "Home", icon: "🏠", items: [
    ["la casa", "the house"], ["el apartamento", "the apartment"],
    ["la cocina", "the kitchen"], ["el dormitorio", "the bedroom"],
    ["el baño", "the bathroom"], ["la llave", "the key"],
    ["la puerta", "the door"], ["la ventana", "the window"],
    ["la renta", "the rent"], ["el perro", "the dog"]
  ]},
  { id: "family", title: "Family", icon: "👨‍👩‍👧", items: [
    ["la familia", "the family"], ["la madre", "the mother"],
    ["el padre", "the father"], ["el hermano", "the brother"],
    ["la hermana", "the sister"], ["la pareja", "the partner"],
    ["el hijo", "the son"], ["la hija", "the daughter"],
    ["los abuelos", "the grandparents"], ["el sobrino", "the nephew"],
    ["la sobrina", "the niece"]
  ]},
  { id: "shop", title: "Shopping", icon: "🛒", items: [
    ["la tienda", "the store"], ["¿Cuánto es?", "How much is it?"],
    ["caro", "expensive"], ["barato", "cheap"], ["en efectivo", "in cash"],
    ["con tarjeta", "by card"], ["Solo estoy mirando", "I'm just looking"],
    ["grande", "big"], ["pequeño", "small"], ["Lo quiero", "I want it"]
  ]},
  { id: "talk", title: "Small talk", icon: "💬", items: [
    ["¿Qué tal?", "How's it going?"],
    ["¿De dónde es usted?", "Where are you from? (polite)"],
    ["Soy de Arizona", "I'm from Arizona"],
    ["Trabajo en el hospital", "I work at the hospital"],
    ["Hace calor", "It's hot (weather)"], ["Hace frío", "It's cold (weather)"],
    ["Me gusta", "I like it"], ["No me gusta", "I don't like it"],
    ["¡Qué bien!", "How nice! / Great!"],
    ["Feliz año nuevo", "Happy New Year"]
  ]},
  { id: "mri", title: "At work: MRI patients", icon: "🧲", review: true, items: [
    ["Soy el técnico de resonancia magnética", "I'm the MRI technologist"],
    ["¿Cuál es su fecha de nacimiento?", "What is your date of birth?"],
    ["¿Tiene metal en el cuerpo?", "Do you have any metal in your body?"],
    ["¿Tiene marcapasos?", "Do you have a pacemaker?"],
    ["¿Tiene claustrofobia?", "Are you claustrophobic?"],
    ["Quítese todo el metal, por favor", "Please take off all metal"],
    ["Acuéstese boca arriba", "Lie down on your back"],
    ["Va a escuchar ruidos fuertes", "You will hear loud noises"],
    ["No se mueva, por favor", "Please don't move"],
    ["Respire y aguante la respiración", "Breathe in and hold your breath"],
    ["Respire normal", "Breathe normally"],
    ["Apriete la pelota si necesita ayuda", "Squeeze the ball if you need help"],
    ["Le voy a poner el contraste", "I'm going to give you the contrast"],
    ["¿Está bien?", "Are you okay?"],
    ["Ya terminamos", "We're all done"]
  ]}
];
