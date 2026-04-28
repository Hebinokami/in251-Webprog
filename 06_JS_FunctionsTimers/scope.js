let num1 = 1;				  //globale Variable

function test()
{
  let num2 = 2;			  //lokale Variable
  alert(num1 + num2);	//nur in Fkt. bekannt
  num1++;
}
alert(num1 + num2);
