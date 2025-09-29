let items= [250, 645, 300, 900, 50]
for(i=0;i<items.length;i++){
per=items[i]/10
offer=items[i]-per
items[i]=(`${items[i]} after 10% off is = ${offer}` )
}
console.log(items)