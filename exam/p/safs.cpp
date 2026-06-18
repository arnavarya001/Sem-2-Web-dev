// print numbers to n
//  #include <iostream>
//  using namespace std;
//  int main(){
//      int n;
//      cout<<"enter the value";
//      cin>>n;
//      int count=1;
//      for(int i =0;i<n;i++){
//          cout<<count;
//          count++;
//      }
//      return 0;
//  }

// //sum of n numbers
// #include <iostream>
// using namespace std;
// int main(){
//     int n;
//     cout<<"enter the value:";
//     cin>>n;

//     int sum =0;
//     for(int i =1;i<=n;i++){
//         // sum = sum+i;
//         sum += i;
//     }
//     cout<< sum<<endl;
//     return 0;
// }

// // fibonacci series
// #include <iostream>
// using namespace std;
// int main()
// {
//     int n;
//     cout << "enter the value: ";
//     cin >> n;

//     int a = 0;
//     int b = 1;
//     cout<<a<<" "<<b<<" ";
//     for (int i = 1; i <= n; i++)
//     {
//         int nextNumber = a + b;
//         cout << nextNumber << " ";
//         a = b;
//         b = nextNumber;
//     }

//     return 0;
// }

// //prime number
// #include <iostream>
// using namespace std;
// int main(){
//     int n;
//     cout<<"enter the value:";
//     cin>>n;
//     if(n <= 1){
//         cout<<" not prime";
//         return 0;
//     }
//     for(int i =2;i<=n-1;i++){
//         if(n%i == 0){
//         cout<<" not prime" ;
//         return 0;;
//     }
//     }
//     cout << "prime";
//     return 0;
// }

// //isprime 2nd approch
// #include <iostream>
// using namespace std;

// int main() {
//     int n;
//     cout << "Enter number: ";
//     cin >> n;

//     bool isprime = 1;

//     for (int i = 2; i < n; i++) {
//         if (n % i == 0) {
//            isprime = 0;
//            break;
//         }
//     }
//     if(isprime == 0){
//         cout<< "not prime"<<endl;
//     }else{
//         cout<<" prime"<<endl;
//     }


//     return 0;
// }


// //continue
// #include <iostream>
// using namespace std;

// int main() {
 
//     for(int i=1;i<5;i++){
//         cout<<"hi"<<endl;
//         cout<<" arnav"<<endl;
//         continue;
//         cout<<" replay"<<endl;
//     }
// }



