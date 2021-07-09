/**
 *
 * @param {Number} val
 * @returns random integer value betwenn 0 and val
*/
const random_int = val => Math.floor(Math.random() * val);

function set_label(id, val) {
    document.getElementById(id).textContent = val
}