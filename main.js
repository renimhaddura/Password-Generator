let form_btn = document.querySelector(".form_btn");
let symbols = document.querySelector(".symbols");
let numbers = document.querySelector(".numbers");
let letters = document.querySelector(".letters");
let form_length = document.querySelector(".form_length");
let sub_form = document.querySelector(".sub_form");
let letters_str = "QWERTYUIOPĞÜASDFGHJKLŞİZXCVBNMÖÇ";
let numbers_str = "1234567890";
let symbols_str = "!'^%&?*/{}[]()>|<";

sub_form.addEventListener("submit", function (event) {
  let form_length_val = parseInt(form_length.value);
  event.preventDefault();
  let includeLetter = letters.checked;
  let includenumbers = numbers.checked;

  let includesymbols = symbols.checked;

  if (form_length_val > 0) {
    GeneratePassword(
      form_length_val,
      includeLetter,
      includenumbers,
      includesymbols
    );
  } else {
    alert("please enter  password length");
  }
});
function GeneratePassword(length, Letter, numbers, symbols) {
  document.querySelector(".result").innerHTML = "";
  let str = "";
  if (Letter) {
    str += letters_str;
  }
  if (numbers) {
    str += numbers_str;
  }
  if (symbols) {
    str += symbols_str;
  }
  if (str.length === 0) {
    alert("En az bir seçenek seçmelisiniz!");
  } else {
    let password = "";
    for (let i = 0; i < length; i++) {
      let randomindex = Math.floor(Math.random() * str.length);
      password += str[randomindex];
    }
    console.log(password);
    //     <p class="text-center text-success">
    //     Generate Password: <span class="text-danger">password</span>
    //   </p>
    document.querySelector(
      ".result"
    ).innerHTML = `<p class="text-center text-success">
    Generate Password: <span class="text-danger">${password}</span>
  </p>`;
  }
}
