let Correctpasswode = 12345 ;
let password1 = null ;

do { password1 = prompt ("Enter your passwode")
    if (password1 === Correctpasswode) {
        console.log("correct paswode")
    } else {
        console.log("wrong passwode")
    }
}while (password1 !== Correctpasswode);
