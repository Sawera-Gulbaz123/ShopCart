#### ----------------------------- IMPORTANCE OF CAPITAL LETTERS --------------------------- #######
React devs always start contexts and components with a capital letter:
✅ ShopContext, UserProvider, CartContext
❌ shopContext, userProvider


##### ######################### EXPORT ######################################################## #########
# EXPORT CONST
if 
export const function
then,
import { function} from ....
# EXPORT DEFAULT
if
export default function
then,
import {function} from...


##### --------------------------------ROUTES -----------------------------------------------######
#Outside
whatever is outside <Routes> will be seen always on the scree
#Inside
And the links inside the Routes depend on the path we select, and then they are seen on the screen



### #### ##### ####################3 ARRAYS AND OBJECTS ########## ########### ################ ############
# Arrays
const cart = ["a", "b", "c"];
cart[0] // "a"
cart[1] // "b"
cart[2] // "c"
👉 Arrays are ordered lists, where indexes (0, 1, 2, …) are automatically assigned keys.
# Objects
let cart = {};
cart[1] = 0;  // here you are MANUALLY creating a key-value pair
Now cart looks like:
{
  1: 0
}

##### ##################################### ROUTES AND NAVIGATION ##############################
1. Route → defines the page (what to show)
Route is used when you’re declaring which component should render for which URL.
You usually put these inside <Routes> in your App.js (or wherever your router is).
2. navigate → moves the user (go to a page)
navigate is a function you use inside your components.
It changes the current URL, which in turn makes React Router pick the right <Route>.


