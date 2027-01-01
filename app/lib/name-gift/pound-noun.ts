/** Arabic counts the pound three ways, and the amount changes with the rate: 809 جنيهات مصرية، 815 جنيهًا مصريًا، 800 جنيه مصري. */
export const poundNoun = (amount: number) => amount % 100 >= 11 ? "جنيهًا مصريًا" : amount % 100 >= 3 ? "جنيهات مصرية" : "جنيه مصري";
