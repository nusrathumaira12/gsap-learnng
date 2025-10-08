function breakTheText(){
var h1 = document.querySelector("h1")
var h1Text = h1.textContent
// 👉 এখানে querySelector("h1") দিয়ে <h1> ট্যাগটা ধরা হয়েছে।
// 👉 তারপর textContent দিয়ে ওই <h1> এর লেখা (যেমন “HELLO”) নেওয়া হয়েছে।

var splittedText = h1Text.split("") 
// 👉 .split("") মানে হলো—
// এই টেক্সটটাকে প্রতিটি অক্ষর অনুযায়ী ভেঙে একটা array বানানো।
// যেমন:
// "HELLO" → ["H", "E", "L", "L", "O"]
var halfValue = splittedText.length/2
// 👉 এখানে মোট অক্ষরের অর্ধেক নেওয়া হয়েছে।
// 3️⃣ var halfValue = splittedText.length / 2

// 👉 13 / 2 = 6.5
// মানে প্রথম ৬টা অক্ষর এক গ্রুপে (class "a")
// আর পরের গুলো আরেক গ্রুপে (class "b")।
var clutter = ""
// 👉 শুরুতে একটা খালি string নেওয়া হয়েছে, যাতে আমরা নিচে প্রতিবার loop ঘুরে নতুন <span> যোগ করতে পারি।
splittedText.forEach(function(elem,idx){
  if(idx<halfValue){
   clutter += `<span class= "a">${elem}</span>`
  }else{
      clutter += `<span class= "b">${elem}</span>`
  }

})
h1.innerHTML = clutter
}

breakTheText()

// 👉 এই forEach প্রতিটি অক্ষর এবং তার index (স্থান) ঘুরে ঘুরে দেখবে।
gsap.from("h1 .a", {
    y: 50,
    duration: 0.6,
    delay: 0.5,
    stagger: 0.15,
    opacity: 0
})
gsap.from("h1 .b", {
    y: 50,
    duration: 0.6,
    delay: 0.5,
    stagger: -0.15,
    opacity: 0
})

// 6️⃣ clutter += ...

// 👉 প্রতি লুপে clutter string-এর শেষে নতুন <span> যোগ হচ্ছে।

// শেষে clutter এর ভেতরে যা থাকবে তা হলো 👇

// <span class="a">N</span>
// <span class="a">u</span>
// <span class="a">s</span>
// <span class="a">r</span>
// <span class="a">a</span>
// <span class="a">t</span>
// <span class="b">H</span>
// <span class="b">u</span>
// <span class="b">m</span>
// <span class="b">a</span>
// <span class="b">i</span>
// <span class="b">r</span>
// <span class="b">a</span>

// 7️⃣ h1.innerHTML = clutter

// 👉 এখন এই তৈরি করা <span> গুলো আবার <h1> এর মধ্যে বসিয়ে দেওয়া হচ্ছে।

// তাহলে <h1> এর ভেতরে থাকবে:

// <h1>
//   <span class="a">N</span>
//   <span class="a">u</span>
//   <span class="a">s</span>
//   <span class="a">r</span>
//   <span class="a">a</span>
//   <span class="a">t</span>
//   <span class="b">H</span>
//   <span class="b">u</span>
//   <span class="b">m</span>
//   <span class="b">a</span>
//   <span class="b">i</span>
//   <span class="b">r</span>
//   <span class="b">a</span>
// </h1>

// 🎯 সারসংক্ষেপে কী হচ্ছে

// ✅ "NusratHumaira" টেক্সটটাকে একেকটা অক্ষরে ভাগ করা হচ্ছে।
// ✅ প্রথম ভাগ (৬টা অক্ষর) পাচ্ছে ক্লাস "a",
// ✅ পরের ভাগ (৭টা অক্ষর) পাচ্ছে ক্লাস "b".
// ✅ সবশেষে <h1> এর মধ্যে নতুনভাবে <span> গুলো ঢুকিয়ে দেওয়া হচ্ছে।

// 👉 এর ফলে GSAP যখন বলে "h1 .a" বা "h1 .b", তখন সে আলাদাভাবে দুই গ্রুপের অক্ষরকে অ্যানিমেট করতে পারে।
// এই কৌশলটাই split-text animation এর মূল ভিত্তি 💫