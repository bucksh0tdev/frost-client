module.exports = {
    format: (number, type = 1) => {
        if(type == 1) {
            if (number >= 1e12) {
                return (number / 1e12).toFixed(1) + 'tr';
            } else if (number >= 1e9) {
                return (number / 1e9).toFixed(1) + 'mr';
            } else if (number >= 1e6) {
                return (number / 1e6).toFixed(1) + 'm';
            } else if (number >= 1e3) {
                return (number / 1e3).toFixed(1) + 'k';
            } else {
                return number.toString();
            }
        } else {
            return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        }
    }   
}