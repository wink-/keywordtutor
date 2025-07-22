const keywordsData = {
    javascript: [
        {
            keyword: "var",
            description: "Declares a variable with function scope or global scope",
            example: "var name = 'John';\nvar age = 25;",
            category: "Variables"
        },
        {
            keyword: "let",
            description: "Declares a block-scoped variable",
            example: "let count = 0;\nlet isActive = true;",
            category: "Variables"
        },
        {
            keyword: "const",
            description: "Declares a block-scoped constant",
            example: "const PI = 3.14159;\nconst API_URL = 'https://api.example.com';",
            category: "Variables"
        },
        {
            keyword: "function",
            description: "Declares a function",
            example: "function greet(name) {\n    return 'Hello, ' + name;\n}",
            category: "Functions"
        },
        {
            keyword: "return",
            description: "Returns a value from a function",
            example: "function add(a, b) {\n    return a + b;\n}",
            category: "Functions"
        },
        {
            keyword: "if",
            description: "Executes code if condition is true",
            example: "if (age >= 18) {\n    console.log('Adult');\n}",
            category: "Control Flow"
        },
        {
            keyword: "else",
            description: "Executes code if if condition is false",
            example: "if (score >= 60) {\n    console.log('Pass');\n} else {\n    console.log('Fail');\n}",
            category: "Control Flow"
        },
        {
            keyword: "for",
            description: "Creates a loop",
            example: "for (let i = 0; i < 5; i++) {\n    console.log(i);\n}",
            category: "Loops"
        },
        {
            keyword: "while",
            description: "Creates a loop that runs while condition is true",
            example: "let i = 0;\nwhile (i < 5) {\n    console.log(i);\n    i++;\n}",
            category: "Loops"
        },
        {
            keyword: "break",
            description: "Exits a loop or switch statement",
            example: "for (let i = 0; i < 10; i++) {\n    if (i === 5) break;\n    console.log(i);\n}",
            category: "Control Flow"
        },
        {
            keyword: "continue",
            description: "Skips current iteration of a loop",
            example: "for (let i = 0; i < 5; i++) {\n    if (i === 2) continue;\n    console.log(i);\n}",
            category: "Control Flow"
        },
        {
            keyword: "try",
            description: "Defines a block of code to test for errors",
            example: "try {\n    riskyFunction();\n} catch (error) {\n    console.log(error);\n}",
            category: "Error Handling"
        },
        {
            keyword: "catch",
            description: "Handles errors thrown in try block",
            example: "try {\n    JSON.parse(invalidJson);\n} catch (error) {\n    console.log('Parse error');\n}",
            category: "Error Handling"
        },
        {
            keyword: "finally",
            description: "Executes code after try/catch regardless of outcome",
            example: "try {\n    doSomething();\n} catch (e) {\n    handleError(e);\n} finally {\n    cleanup();\n}",
            category: "Error Handling"
        },
        {
            keyword: "class",
            description: "Declares a class",
            example: "class Person {\n    constructor(name) {\n        this.name = name;\n    }\n}",
            category: "Classes"
        },
        {
            keyword: "new",
            description: "Creates a new instance of an object",
            example: "const person = new Person('John');\nconst date = new Date();",
            category: "Objects"
        },
        {
            keyword: "this",
            description: "Refers to the current object",
            example: "class Car {\n    constructor(brand) {\n        this.brand = brand;\n    }\n}",
            category: "Objects"
        },
        {
            keyword: "async",
            description: "Declares an asynchronous function",
            example: "async function fetchData() {\n    const response = await fetch(url);\n    return response.json();\n}",
            category: "Async"
        },
        {
            keyword: "await",
            description: "Waits for a promise to resolve",
            example: "async function getData() {\n    const data = await fetchFromAPI();\n    console.log(data);\n}",
            category: "Async"
        },
        {
            keyword: "import",
            description: "Imports modules or specific exports",
            example: "import React from 'react';\nimport { useState } from 'react';",
            category: "Modules"
        },
        {
            keyword: "export",
            description: "Exports functions, objects, or primitives",
            example: "export function helper() { }\nexport default MyComponent;",
            category: "Modules"
        },
        {
            keyword: "typeof",
            description: "Returns the type of a variable",
            example: "console.log(typeof 42); // 'number'\nconsole.log(typeof 'hello'); // 'string'",
            category: "Operators"
        },
        {
            keyword: "instanceof",
            description: "Tests if an object is an instance of a constructor",
            example: "const arr = [];\nconsole.log(arr instanceof Array); // true",
            category: "Operators"
        },
        {
            keyword: "null",
            description: "Represents intentional absence of value",
            example: "let data = null;\nif (data === null) { loadData(); }",
            category: "Primitives"
        },
        {
            keyword: "undefined",
            description: "Represents uninitialized or missing value",
            example: "let x;\nconsole.log(x); // undefined",
            category: "Primitives"
        },
        {
            keyword: "true",
            description: "Boolean true value",
            example: "let isReady = true;\nif (isReady) { start(); }",
            category: "Primitives"
        },
        {
            keyword: "false",
            description: "Boolean false value",
            example: "let isComplete = false;\nwhile (!isComplete) { work(); }",
            category: "Primitives"
        }
    ],
    
    typescript: [
        {
            keyword: "interface",
            description: "Defines the structure of an object",
            example: "interface User {\n    name: string;\n    age: number;\n}",
            category: "Types"
        },
        {
            keyword: "type",
            description: "Creates a type alias",
            example: "type ID = string | number;\ntype Status = 'pending' | 'complete';",
            category: "Types"
        },
        {
            keyword: "enum",
            description: "Defines a set of named constants",
            example: "enum Color {\n    Red,\n    Green,\n    Blue\n}",
            category: "Types"
        },
        {
            keyword: "public",
            description: "Makes class members accessible from anywhere",
            example: "class User {\n    public name: string;\n    constructor(name: string) {\n        this.name = name;\n    }\n}",
            category: "Access Modifiers"
        },
        {
            keyword: "private",
            description: "Makes class members accessible only within the class",
            example: "class BankAccount {\n    private balance: number = 0;\n    deposit(amount: number) {\n        this.balance += amount;\n    }\n}",
            category: "Access Modifiers"
        },
        {
            keyword: "protected",
            description: "Makes class members accessible within class and subclasses",
            example: "class Animal {\n    protected name: string;\n}\nclass Dog extends Animal {\n    bark() {\n        console.log(this.name);\n    }\n}",
            category: "Access Modifiers"
        },
        {
            keyword: "readonly",
            description: "Makes properties immutable after initialization",
            example: "interface Point {\n    readonly x: number;\n    readonly y: number;\n}",
            category: "Modifiers"
        },
        {
            keyword: "static",
            description: "Creates class-level members",
            example: "class MathUtils {\n    static PI = 3.14159;\n    static area(radius: number) {\n        return this.PI * radius * radius;\n    }\n}",
            category: "Modifiers"
        },
        {
            keyword: "abstract",
            description: "Defines abstract classes that cannot be instantiated",
            example: "abstract class Shape {\n    abstract area(): number;\n}\nclass Circle extends Shape {\n    area() { return 0; }\n}",
            category: "Classes"
        },
        {
            keyword: "implements",
            description: "Ensures a class conforms to a contract",
            example: "interface Flyable {\n    fly(): void;\n}\nclass Bird implements Flyable {\n    fly() { console.log('Flying'); }\n}",
            category: "Classes"
        },
        {
            keyword: "extends",
            description: "Creates inheritance relationship",
            example: "class Animal {\n    name: string;\n}\nclass Dog extends Animal {\n    breed: string;\n}",
            category: "Classes"
        },
        {
            keyword: "generic",
            description: "Creates reusable components with type parameters",
            example: "function identity<T>(arg: T): T {\n    return arg;\n}\nconst result = identity<string>('hello');",
            category: "Generics"
        },
        {
            keyword: "namespace",
            description: "Organizes code into logical groups",
            example: "namespace Utilities {\n    export function log(msg: string) {\n        console.log(msg);\n    }\n}",
            category: "Organization"
        },
        {
            keyword: "declare",
            description: "Declares ambient types for external libraries",
            example: "declare var jQuery: any;\ndeclare module 'lodash' {\n    export function map(arr: any[]): any[];\n}",
            category: "Declarations"
        },
        {
            keyword: "as",
            description: "Type assertion to tell compiler about type",
            example: "const element = document.getElementById('myId') as HTMLInputElement;\nconst value = someValue as string;",
            category: "Type Assertions"
        },
        {
            keyword: "keyof",
            description: "Creates union of property names",
            example: "interface User {\n    name: string;\n    age: number;\n}\ntype UserKeys = keyof User; // 'name' | 'age'",
            category: "Utility Types"
        },
        {
            keyword: "typeof",
            description: "Gets type of a variable or property",
            example: "const user = { name: 'John', age: 30 };\ntype User = typeof user;",
            category: "Utility Types"
        },
        {
            keyword: "never",
            description: "Represents values that never occur",
            example: "function error(message: string): never {\n    throw new Error(message);\n}",
            category: "Types"
        },
        {
            keyword: "unknown",
            description: "Type-safe alternative to any",
            example: "let value: unknown = 'hello';\nif (typeof value === 'string') {\n    console.log(value.toUpperCase());\n}",
            category: "Types"
        },
        {
            keyword: "void",
            description: "Represents absence of return value",
            example: "function logMessage(msg: string): void {\n    console.log(msg);\n}",
            category: "Types"
        }
    ],
    
    python: [
        {
            keyword: "def",
            description: "Defines a function",
            example: "def greet(name):\n    return f'Hello, {name}!'",
            category: "Functions"
        },
        {
            keyword: "class",
            description: "Defines a class",
            example: "class Person:\n    def __init__(self, name):\n        self.name = name",
            category: "Classes"
        },
        {
            keyword: "if",
            description: "Conditional statement",
            example: "if age >= 18:\n    print('Adult')\nelse:\n    print('Minor')",
            category: "Control Flow"
        },
        {
            keyword: "elif",
            description: "Else if conditional",
            example: "if score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelse:\n    grade = 'C'",
            category: "Control Flow"
        },
        {
            keyword: "else",
            description: "Alternative condition",
            example: "if x > 0:\n    print('Positive')\nelse:\n    print('Not positive')",
            category: "Control Flow"
        },
        {
            keyword: "for",
            description: "Iteration loop",
            example: "for i in range(5):\n    print(i)\n\nfor item in items:\n    process(item)",
            category: "Loops"
        },
        {
            keyword: "while",
            description: "Loop while condition is true",
            example: "count = 0\nwhile count < 5:\n    print(count)\n    count += 1",
            category: "Loops"
        },
        {
            keyword: "break",
            description: "Exit loop early",
            example: "for i in range(10):\n    if i == 5:\n        break\n    print(i)",
            category: "Control Flow"
        },
        {
            keyword: "continue",
            description: "Skip to next iteration",
            example: "for i in range(5):\n    if i == 2:\n        continue\n    print(i)",
            category: "Control Flow"
        },
        {
            keyword: "try",
            description: "Exception handling block",
            example: "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print('Cannot divide by zero')",
            category: "Error Handling"
        },
        {
            keyword: "except",
            description: "Catches exceptions",
            example: "try:\n    value = int(input())\nexcept ValueError:\n    print('Invalid number')",
            category: "Error Handling"
        },
        {
            keyword: "finally",
            description: "Always executes after try/except",
            example: "try:\n    file = open('data.txt')\nexcept FileNotFoundError:\n    print('File not found')\nfinally:\n    file.close()",
            category: "Error Handling"
        },
        {
            keyword: "import",
            description: "Imports modules",
            example: "import math\nfrom datetime import datetime\nimport numpy as np",
            category: "Modules"
        },
        {
            keyword: "from",
            description: "Imports specific items from module",
            example: "from math import sqrt, pi\nfrom collections import Counter",
            category: "Modules"
        },
        {
            keyword: "return",
            description: "Returns value from function",
            example: "def add(a, b):\n    return a + b\n\nresult = add(3, 4)",
            category: "Functions"
        },
        {
            keyword: "yield",
            description: "Creates generator function",
            example: "def fibonacci():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b",
            category: "Functions"
        },
        {
            keyword: "lambda",
            description: "Creates anonymous function",
            example: "square = lambda x: x ** 2\nnumbers = list(map(lambda x: x * 2, [1, 2, 3]))",
            category: "Functions"
        },
        {
            keyword: "with",
            description: "Context manager for resource handling",
            example: "with open('file.txt', 'r') as f:\n    content = f.read()\n\nwith database.transaction():\n    save_data()",
            category: "Context Managers"
        },
        {
            keyword: "as",
            description: "Alias for imports or exception binding",
            example: "import numpy as np\ntry:\n    risky_operation()\nexcept Exception as e:\n    print(f'Error: {e}')",
            category: "Aliases"
        },
        {
            keyword: "pass",
            description: "Placeholder statement",
            example: "def todo_function():\n    pass\n\nclass EmptyClass:\n    pass",
            category: "Control Flow"
        },
        {
            keyword: "None",
            description: "Represents null/empty value",
            example: "def maybe_return(condition):\n    if condition:\n        return 'value'\n    return None",
            category: "Primitives"
        },
        {
            keyword: "True",
            description: "Boolean true value",
            example: "is_active = True\nif is_active:\n    start_process()",
            category: "Primitives"
        },
        {
            keyword: "False",
            description: "Boolean false value",
            example: "is_complete = False\nwhile not is_complete:\n    continue_work()",
            category: "Primitives"
        },
        {
            keyword: "and",
            description: "Logical AND operator",
            example: "if age >= 18 and has_license:\n    can_drive = True",
            category: "Operators"
        },
        {
            keyword: "or",
            description: "Logical OR operator",
            example: "if is_weekend or is_holiday:\n    sleep_in = True",
            category: "Operators"
        },
        {
            keyword: "not",
            description: "Logical NOT operator",
            example: "if not is_empty:\n    process_data()\n\nwhile not finished:\n    continue_work()",
            category: "Operators"
        },
        {
            keyword: "in",
            description: "Membership test operator",
            example: "if 'python' in skills:\n    print('Python developer')\n\nfor char in 'hello':\n    print(char)",
            category: "Operators"
        },
        {
            keyword: "is",
            description: "Identity comparison operator",
            example: "if value is None:\n    initialize()\n\nif type(x) is list:\n    process_list(x)",
            category: "Operators"
        },
        {
            keyword: "global",
            description: "Declares global variable",
            example: "counter = 0\n\ndef increment():\n    global counter\n    counter += 1",
            category: "Scope"
        },
        {
            keyword: "nonlocal",
            description: "Declares nonlocal variable",
            example: "def outer():\n    x = 10\n    def inner():\n        nonlocal x\n        x += 1\n    return inner",
            category: "Scope"
        }
    ],
    
    php: [
        {
            keyword: "<?php",
            description: "PHP opening tag",
            example: "<?php\necho 'Hello, World!';\n?>",
            category: "Syntax"
        },
        {
            keyword: "echo",
            description: "Outputs strings",
            example: "echo 'Hello, World!';\necho $name . ' is ' . $age . ' years old';",
            category: "Output"
        },
        {
            keyword: "print",
            description: "Outputs a string",
            example: "print 'Hello, World!';\nprint($message);",
            category: "Output"
        },
        {
            keyword: "var_dump",
            description: "Displays structured information about variables",
            example: "var_dump($array);\nvar_dump($object, $string);",
            category: "Debugging"
        },
        {
            keyword: "function",
            description: "Defines a function",
            example: "function greet($name) {\n    return 'Hello, ' . $name;\n}\n\nfunction add($a, $b = 0) {\n    return $a + $b;\n}",
            category: "Functions"
        },
        {
            keyword: "class",
            description: "Defines a class",
            example: "class Person {\n    public $name;\n    \n    public function __construct($name) {\n        $this->name = $name;\n    }\n}",
            category: "Classes"
        },
        {
            keyword: "public",
            description: "Public visibility modifier",
            example: "class MyClass {\n    public $publicVar = 'Everyone can see this';\n    \n    public function publicMethod() {\n        return 'Public method';\n    }\n}",
            category: "Visibility"
        },
        {
            keyword: "private",
            description: "Private visibility modifier",
            example: "class MyClass {\n    private $secret = 'Only this class can see this';\n    \n    private function privateMethod() {\n        return $this->secret;\n    }\n}",
            category: "Visibility"
        },
        {
            keyword: "protected",
            description: "Protected visibility modifier",
            example: "class Parent {\n    protected $inherited = 'Subclasses can see this';\n}\n\nclass Child extends Parent {\n    public function getInherited() {\n        return $this->inherited;\n    }\n}",
            category: "Visibility"
        },
        {
            keyword: "extends",
            description: "Class inheritance",
            example: "class Animal {\n    public $name;\n}\n\nclass Dog extends Animal {\n    public function bark() {\n        return 'Woof!';\n    }\n}",
            category: "Inheritance"
        },
        {
            keyword: "interface",
            description: "Defines a contract for classes",
            example: "interface Drawable {\n    public function draw();\n}\n\nclass Circle implements Drawable {\n    public function draw() {\n        echo 'Drawing circle';\n    }\n}",
            category: "Interfaces"
        },
        {
            keyword: "implements",
            description: "Implements an interface",
            example: "interface Logger {\n    public function log($message);\n}\n\nclass FileLogger implements Logger {\n    public function log($message) {\n        file_put_contents('log.txt', $message);\n    }\n}",
            category: "Interfaces"
        },
        {
            keyword: "if",
            description: "Conditional statement",
            example: "if ($age >= 18) {\n    echo 'Adult';\n} elseif ($age >= 13) {\n    echo 'Teenager';\n} else {\n    echo 'Child';\n}",
            category: "Control Flow"
        },
        {
            keyword: "else",
            description: "Alternative condition",
            example: "if ($loggedIn) {\n    showDashboard();\n} else {\n    showLoginForm();\n}",
            category: "Control Flow"
        },
        {
            keyword: "elseif",
            description: "Additional condition",
            example: "if ($score >= 90) {\n    $grade = 'A';\n} elseif ($score >= 80) {\n    $grade = 'B';\n} else {\n    $grade = 'F';\n}",
            category: "Control Flow"
        },
        {
            keyword: "for",
            description: "For loop",
            example: "for ($i = 0; $i < 10; $i++) {\n    echo $i;\n}\n\nfor ($i = 1; $i <= 5; $i++) {\n    echo 'Number: ' . $i;\n}",
            category: "Loops"
        },
        {
            keyword: "foreach",
            description: "Iterates over arrays or objects",
            example: "$fruits = ['apple', 'banana', 'orange'];\nforeach ($fruits as $fruit) {\n    echo $fruit;\n}\n\nforeach ($array as $key => $value) {\n    echo $key . ': ' . $value;\n}",
            category: "Loops"
        },
        {
            keyword: "while",
            description: "While loop",
            example: "$i = 0;\nwhile ($i < 5) {\n    echo $i;\n    $i++;\n}",
            category: "Loops"
        },
        {
            keyword: "do",
            description: "Do-while loop",
            example: "$i = 0;\ndo {\n    echo $i;\n    $i++;\n} while ($i < 5);",
            category: "Loops"
        },
        {
            keyword: "break",
            description: "Exits loop or switch",
            example: "for ($i = 0; $i < 10; $i++) {\n    if ($i == 5) {\n        break;\n    }\n    echo $i;\n}",
            category: "Control Flow"
        },
        {
            keyword: "continue",
            description: "Skips current iteration",
            example: "for ($i = 0; $i < 10; $i++) {\n    if ($i % 2 == 0) {\n        continue;\n    }\n    echo $i; // Only odd numbers\n}",
            category: "Control Flow"
        },
        {
            keyword: "try",
            description: "Exception handling",
            example: "try {\n    $result = riskyOperation();\n} catch (Exception $e) {\n    echo 'Error: ' . $e->getMessage();\n} finally {\n    cleanup();\n}",
            category: "Error Handling"
        },
        {
            keyword: "catch",
            description: "Catches exceptions",
            example: "try {\n    connectToDatabase();\n} catch (PDOException $e) {\n    echo 'Database error: ' . $e->getMessage();\n} catch (Exception $e) {\n    echo 'General error: ' . $e->getMessage();\n}",
            category: "Error Handling"
        },
        {
            keyword: "finally",
            description: "Always executes after try/catch",
            example: "try {\n    $file = fopen('data.txt', 'r');\n    processFile($file);\n} catch (Exception $e) {\n    logError($e);\n} finally {\n    if ($file) fclose($file);\n}",
            category: "Error Handling"
        },
        {
            keyword: "return",
            description: "Returns value from function",
            example: "function multiply($a, $b) {\n    return $a * $b;\n}\n\n$result = multiply(5, 3);",
            category: "Functions"
        },
        {
            keyword: "include",
            description: "Includes and evaluates file",
            example: "include 'header.php';\ninclude_once 'config.php';",
            category: "File Inclusion"
        },
        {
            keyword: "require",
            description: "Requires file (fatal error if not found)",
            example: "require 'database.php';\nrequire_once 'functions.php';",
            category: "File Inclusion"
        },
        {
            keyword: "array",
            description: "Creates an array",
            example: "$fruits = array('apple', 'banana', 'orange');\n$person = array('name' => 'John', 'age' => 30);",
            category: "Data Types"
        },
        {
            keyword: "null",
            description: "Represents no value",
            example: "$value = null;\nif ($value === null) {\n    echo 'Value is null';\n}",
            category: "Data Types"
        },
        {
            keyword: "true",
            description: "Boolean true value",
            example: "$isActive = true;\nif ($isActive === true) {\n    startProcess();\n}",
            category: "Data Types"
        },
        {
            keyword: "false",
            description: "Boolean false value",
            example: "$isComplete = false;\nwhile ($isComplete === false) {\n    continueWork();\n}",
            category: "Data Types"
        }
    ],
    
    golang: [
        {
            keyword: "package",
            description: "Declares package name",
            example: "package main\n\npackage utils\n\npackage myproject",
            category: "Package"
        },
        {
            keyword: "import",
            description: "Imports packages",
            example: "import \"fmt\"\nimport (\n    \"net/http\"\n    \"encoding/json\"\n)",
            category: "Package"
        },
        {
            keyword: "func",
            description: "Declares a function",
            example: "func greet(name string) string {\n    return \"Hello, \" + name\n}\n\nfunc add(a, b int) int {\n    return a + b\n}",
            category: "Functions"
        },
        {
            keyword: "var",
            description: "Declares variables",
            example: "var name string\nvar age int = 25\nvar isActive bool",
            category: "Variables"
        },
        {
            keyword: "const",
            description: "Declares constants",
            example: "const PI = 3.14159\nconst (\n    StatusOK = 200\n    StatusNotFound = 404\n)",
            category: "Variables"
        },
        {
            keyword: "type",
            description: "Defines custom types",
            example: "type Person struct {\n    Name string\n    Age  int\n}\n\ntype StringSlice []string",
            category: "Types"
        },
        {
            keyword: "struct",
            description: "Defines a structure",
            example: "type User struct {\n    ID    int\n    Name  string\n    Email string\n}",
            category: "Types"
        },
        {
            keyword: "interface",
            description: "Defines an interface",
            example: "type Writer interface {\n    Write([]byte) (int, error)\n}\n\ntype Shape interface {\n    Area() float64\n}",
            category: "Interfaces"
        },
        {
            keyword: "if",
            description: "Conditional statement",
            example: "if age >= 18 {\n    fmt.Println(\"Adult\")\n} else if age >= 13 {\n    fmt.Println(\"Teenager\")\n} else {\n    fmt.Println(\"Child\")\n}",
            category: "Control Flow"
        },
        {
            keyword: "else",
            description: "Alternative condition",
            example: "if err != nil {\n    return err\n} else {\n    fmt.Println(\"Success\")\n}",
            category: "Control Flow"
        },
        {
            keyword: "for",
            description: "Loop statement",
            example: "for i := 0; i < 10; i++ {\n    fmt.Println(i)\n}\n\nfor key, value := range map {\n    fmt.Println(key, value)\n}",
            category: "Loops"
        },
        {
            keyword: "range",
            description: "Iterates over collections",
            example: "for i, v := range slice {\n    fmt.Println(i, v)\n}\n\nfor key := range map {\n    fmt.Println(key)\n}",
            category: "Loops"
        },
        {
            keyword: "break",
            description: "Exits loop",
            example: "for i := 0; i < 10; i++ {\n    if i == 5 {\n        break\n    }\n    fmt.Println(i)\n}",
            category: "Control Flow"
        },
        {
            keyword: "continue",
            description: "Skips current iteration",
            example: "for i := 0; i < 10; i++ {\n    if i%2 == 0 {\n        continue\n    }\n    fmt.Println(i)\n}",
            category: "Control Flow"
        },
        {
            keyword: "switch",
            description: "Switch statement",
            example: "switch day {\ncase \"Monday\":\n    fmt.Println(\"Start of week\")\ncase \"Friday\":\n    fmt.Println(\"TGIF\")\ndefault:\n    fmt.Println(\"Regular day\")\n}",
            category: "Control Flow"
        },
        {
            keyword: "case",
            description: "Case in switch statement",
            example: "switch grade {\ncase 'A':\n    fmt.Println(\"Excellent\")\ncase 'B', 'C':\n    fmt.Println(\"Good\")\ndefault:\n    fmt.Println(\"Needs improvement\")\n}",
            category: "Control Flow"
        },
        {
            keyword: "default",
            description: "Default case in switch",
            example: "switch value {\ncase 1:\n    fmt.Println(\"One\")\ncase 2:\n    fmt.Println(\"Two\")\ndefault:\n    fmt.Println(\"Other\")\n}",
            category: "Control Flow"
        },
        {
            keyword: "return",
            description: "Returns from function",
            example: "func divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}",
            category: "Functions"
        },
        {
            keyword: "defer",
            description: "Defers execution until function returns",
            example: "func readFile(filename string) {\n    file, err := os.Open(filename)\n    if err != nil {\n        return\n    }\n    defer file.Close()\n    // work with file\n}",
            category: "Control Flow"
        },
        {
            keyword: "go",
            description: "Starts a goroutine",
            example: "go func() {\n    fmt.Println(\"Running in goroutine\")\n}()\n\ngo processData(data)",
            category: "Concurrency"
        },
        {
            keyword: "chan",
            description: "Declares a channel",
            example: "ch := make(chan int)\nvar msgChan chan string\nbufferChan := make(chan int, 10)",
            category: "Concurrency"
        },
        {
            keyword: "select",
            description: "Waits on multiple channel operations",
            example: "select {\ncase msg := <-ch1:\n    fmt.Println(\"Received:\", msg)\ncase <-timeout:\n    fmt.Println(\"Timeout\")\ndefault:\n    fmt.Println(\"No data\")\n}",
            category: "Concurrency"
        },
        {
            keyword: "make",
            description: "Creates slices, maps, and channels",
            example: "slice := make([]int, 5)\nmap := make(map[string]int)\nchan := make(chan bool)",
            category: "Built-in Functions"
        },
        {
            keyword: "new",
            description: "Allocates zeroed memory",
            example: "ptr := new(int)\nperson := new(Person)\n*ptr = 42",
            category: "Built-in Functions"
        },
        {
            keyword: "len",
            description: "Returns length of collections",
            example: "fmt.Println(len(slice))\nfmt.Println(len(\"hello\"))\nfmt.Println(len(map))",
            category: "Built-in Functions"
        },
        {
            keyword: "cap",
            description: "Returns capacity of slices",
            example: "slice := make([]int, 5, 10)\nfmt.Println(cap(slice)) // 10\nfmt.Println(len(slice)) // 5",
            category: "Built-in Functions"
        },
        {
            keyword: "append",
            description: "Appends elements to slice",
            example: "slice := []int{1, 2, 3}\nslice = append(slice, 4, 5)\nslice = append(slice, otherSlice...)",
            category: "Built-in Functions"
        },
        {
            keyword: "delete",
            description: "Deletes map elements",
            example: "m := map[string]int{\"a\": 1, \"b\": 2}\ndelete(m, \"a\")\nfmt.Println(m) // map[b:2]",
            category: "Built-in Functions"
        },
        {
            keyword: "nil",
            description: "Zero value for pointers, interfaces, maps, slices, channels",
            example: "var ptr *int\nif ptr == nil {\n    fmt.Println(\"Pointer is nil\")\n}",
            category: "Values"
        },
        {
            keyword: "true",
            description: "Boolean true value",
            example: "var isActive bool = true\nif isActive {\n    startService()\n}",
            category: "Values"
        },
        {
            keyword: "false",
            description: "Boolean false value",
            example: "var isComplete bool = false\nfor !isComplete {\n    work()\n}",
            category: "Values"
        }
    ],
    
    html: [
        {
            keyword: "<!DOCTYPE>",
            description: "Declares document type",
            example: "<!DOCTYPE html>\n<html>\n<head>\n    <title>My Page</title>\n</head>\n<body>\n    <p>Hello World</p>\n</body>\n</html>",
            category: "Document Structure"
        },
        {
            keyword: "<html>",
            description: "Root element of HTML document",
            example: "<html lang=\"en\">\n    <head>...</head>\n    <body>...</body>\n</html>",
            category: "Document Structure"
        },
        {
            keyword: "<head>",
            description: "Contains metadata about the document",
            example: "<head>\n    <meta charset=\"UTF-8\">\n    <title>Page Title</title>\n    <link rel=\"stylesheet\" href=\"style.css\">\n</head>",
            category: "Document Structure"
        },
        {
            keyword: "<body>",
            description: "Contains visible page content",
            example: "<body>\n    <header>Header content</header>\n    <main>Main content</main>\n    <footer>Footer content</footer>\n</body>",
            category: "Document Structure"
        },
        {
            keyword: "<title>",
            description: "Sets document title",
            example: "<title>My Amazing Website</title>",
            category: "Metadata"
        },
        {
            keyword: "<meta>",
            description: "Provides metadata about the document",
            example: "<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Page description\">",
            category: "Metadata"
        },
        {
            keyword: "<link>",
            description: "Links external resources",
            example: "<link rel=\"stylesheet\" href=\"styles.css\">\n<link rel=\"icon\" href=\"favicon.ico\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">",
            category: "Metadata"
        },
        {
            keyword: "<script>",
            description: "Embeds or references JavaScript",
            example: "<script src=\"script.js\"></script>\n<script>\n    console.log('Hello World');\n</script>",
            category: "Scripting"
        },
        {
            keyword: "<h1>",
            description: "Main heading (largest)",
            example: "<h1>Main Page Title</h1>\n<h2>Section Title</h2>\n<h3>Subsection Title</h3>",
            category: "Headings"
        },
        {
            keyword: "<p>",
            description: "Paragraph of text",
            example: "<p>This is a paragraph of text with <strong>bold</strong> and <em>italic</em> formatting.</p>",
            category: "Text"
        },
        {
            keyword: "<a>",
            description: "Creates hyperlinks",
            example: "<a href=\"https://example.com\">External Link</a>\n<a href=\"#section\">Internal Link</a>\n<a href=\"mailto:email@example.com\">Email Link</a>",
            category: "Links"
        },
        {
            keyword: "<img>",
            description: "Embeds images",
            example: "<img src=\"image.jpg\" alt=\"Description\" width=\"300\" height=\"200\">\n<img src=\"logo.png\" alt=\"Company Logo\">",
            category: "Media"
        },
        {
            keyword: "<div>",
            description: "Generic container element",
            example: "<div class=\"container\">\n    <div id=\"header\">Header</div>\n    <div class=\"content\">Content</div>\n</div>",
            category: "Layout"
        },
        {
            keyword: "<span>",
            description: "Inline container element",
            example: "<p>This is <span class=\"highlight\">highlighted text</span> in a paragraph.</p>",
            category: "Layout"
        },
        {
            keyword: "<ul>",
            description: "Unordered (bulleted) list",
            example: "<ul>\n    <li>First item</li>\n    <li>Second item</li>\n    <li>Third item</li>\n</ul>",
            category: "Lists"
        },
        {
            keyword: "<ol>",
            description: "Ordered (numbered) list",
            example: "<ol>\n    <li>Step one</li>\n    <li>Step two</li>\n    <li>Step three</li>\n</ol>",
            category: "Lists"
        },
        {
            keyword: "<li>",
            description: "List item",
            example: "<ul>\n    <li>Apple</li>\n    <li>Banana</li>\n    <li>Orange</li>\n</ul>",
            category: "Lists"
        },
        {
            keyword: "<table>",
            description: "Creates data tables",
            example: "<table>\n    <thead>\n        <tr><th>Name</th><th>Age</th></tr>\n    </thead>\n    <tbody>\n        <tr><td>John</td><td>25</td></tr>\n    </tbody>\n</table>",
            category: "Tables"
        },
        {
            keyword: "<form>",
            description: "Creates input forms",
            example: "<form action=\"/submit\" method=\"post\">\n    <input type=\"text\" name=\"username\">\n    <input type=\"password\" name=\"password\">\n    <button type=\"submit\">Login</button>\n</form>",
            category: "Forms"
        },
        {
            keyword: "<input>",
            description: "Creates form input fields",
            example: "<input type=\"text\" placeholder=\"Enter name\">\n<input type=\"email\" required>\n<input type=\"checkbox\" checked>",
            category: "Forms"
        },
        {
            keyword: "<button>",
            description: "Creates clickable buttons",
            example: "<button type=\"submit\">Submit Form</button>\n<button onclick=\"alert('Clicked!')\">Click Me</button>",
            category: "Forms"
        },
        {
            keyword: "<header>",
            description: "Defines header section",
            example: "<header>\n    <nav>\n        <ul>\n            <li><a href=\"#home\">Home</a></li>\n            <li><a href=\"#about\">About</a></li>\n        </ul>\n    </nav>\n</header>",
            category: "Semantic"
        },
        {
            keyword: "<nav>",
            description: "Defines navigation section",
            example: "<nav>\n    <a href=\"#home\">Home</a>\n    <a href=\"#services\">Services</a>\n    <a href=\"#contact\">Contact</a>\n</nav>",
            category: "Semantic"
        },
        {
            keyword: "<main>",
            description: "Defines main content area",
            example: "<main>\n    <article>\n        <h1>Article Title</h1>\n        <p>Article content...</p>\n    </article>\n</main>",
            category: "Semantic"
        },
        {
            keyword: "<section>",
            description: "Defines distinct sections",
            example: "<section id=\"about\">\n    <h2>About Us</h2>\n    <p>Information about the company...</p>\n</section>",
            category: "Semantic"
        },
        {
            keyword: "<article>",
            description: "Defines independent content",
            example: "<article>\n    <h2>Blog Post Title</h2>\n    <p>Published on <time datetime=\"2023-12-01\">December 1, 2023</time></p>\n    <p>Blog post content...</p>\n</article>",
            category: "Semantic"
        },
        {
            keyword: "<footer>",
            description: "Defines footer section",
            example: "<footer>\n    <p>&copy; 2023 Company Name. All rights reserved.</p>\n    <nav>\n        <a href=\"#privacy\">Privacy</a>\n        <a href=\"#terms\">Terms</a>\n    </nav>\n</footer>",
            category: "Semantic"
        }
    ],
    
    css: [
        {
            keyword: "color",
            description: "Sets text color",
            example: "h1 {\n    color: #333;\n    color: rgb(255, 0, 0);\n    color: blue;\n}",
            category: "Color & Background"
        },
        {
            keyword: "background-color",
            description: "Sets background color",
            example: ".header {\n    background-color: #f0f0f0;\n    background-color: rgba(0, 0, 0, 0.5);\n}",
            category: "Color & Background"
        },
        {
            keyword: "font-size",
            description: "Sets text size",
            example: "p {\n    font-size: 16px;\n    font-size: 1.2em;\n    font-size: 1rem;\n}",
            category: "Typography"
        },
        {
            keyword: "font-family",
            description: "Sets font typeface",
            example: "body {\n    font-family: 'Arial', sans-serif;\n    font-family: 'Times New Roman', serif;\n}",
            category: "Typography"
        },
        {
            keyword: "font-weight",
            description: "Sets font thickness",
            example: ".bold {\n    font-weight: bold;\n    font-weight: 700;\n    font-weight: normal;\n}",
            category: "Typography"
        },
        {
            keyword: "margin",
            description: "Sets outer spacing",
            example: ".box {\n    margin: 10px;\n    margin: 10px 20px;\n    margin-top: 15px;\n}",
            category: "Box Model"
        },
        {
            keyword: "padding",
            description: "Sets inner spacing",
            example: ".container {\n    padding: 20px;\n    padding: 10px 15px 20px 25px;\n    padding-left: 30px;\n}",
            category: "Box Model"
        },
        {
            keyword: "border",
            description: "Sets element border",
            example: ".card {\n    border: 1px solid #ccc;\n    border-top: 2px dashed red;\n    border-radius: 5px;\n}",
            category: "Box Model"
        },
        {
            keyword: "width",
            description: "Sets element width",
            example: ".sidebar {\n    width: 300px;\n    width: 25%;\n    width: 100vw;\n}",
            category: "Layout"
        },
        {
            keyword: "height",
            description: "Sets element height",
            example: ".hero {\n    height: 400px;\n    height: 50vh;\n    min-height: 200px;\n}",
            category: "Layout"
        },
        {
            keyword: "display",
            description: "Sets how element is displayed",
            example: ".hidden {\n    display: none;\n}\n.flex {\n    display: flex;\n}\n.grid {\n    display: grid;\n}",
            category: "Layout"
        },
        {
            keyword: "position",
            description: "Sets positioning method",
            example: ".fixed-header {\n    position: fixed;\n    top: 0;\n}\n.absolute {\n    position: absolute;\n    right: 10px;\n}",
            category: "Positioning"
        },
        {
            keyword: "top",
            description: "Sets distance from top",
            example: ".popup {\n    position: absolute;\n    top: 50px;\n    top: 10%;\n}",
            category: "Positioning"
        },
        {
            keyword: "left",
            description: "Sets distance from left",
            example: ".sidebar {\n    position: fixed;\n    left: 0;\n    left: 20px;\n}",
            category: "Positioning"
        },
        {
            keyword: "flex",
            description: "Sets flex properties",
            example: ".flex-container {\n    display: flex;\n}\n.flex-item {\n    flex: 1;\n    flex-grow: 2;\n}",
            category: "Flexbox"
        },
        {
            keyword: "justify-content",
            description: "Aligns flex items horizontally",
            example: ".container {\n    display: flex;\n    justify-content: center;\n    justify-content: space-between;\n}",
            category: "Flexbox"
        },
        {
            keyword: "align-items",
            description: "Aligns flex items vertically",
            example: ".container {\n    display: flex;\n    align-items: center;\n    align-items: flex-start;\n}",
            category: "Flexbox"
        },
        {
            keyword: "grid",
            description: "Sets grid properties",
            example: ".grid-container {\n    display: grid;\n    grid-template-columns: 1fr 2fr 1fr;\n    grid-gap: 20px;\n}",
            category: "Grid"
        },
        {
            keyword: "grid-template-columns",
            description: "Defines grid columns",
            example: ".grid {\n    grid-template-columns: repeat(3, 1fr);\n    grid-template-columns: 200px auto 100px;\n}",
            category: "Grid"
        },
        {
            keyword: "transition",
            description: "Creates smooth animations",
            example: ".button {\n    transition: all 0.3s ease;\n    transition: background-color 0.5s;\n}",
            category: "Animation"
        },
        {
            keyword: "transform",
            description: "Applies 2D/3D transformations",
            example: ".rotate {\n    transform: rotate(45deg);\n    transform: scale(1.2) translateX(10px);\n}",
            category: "Animation"
        },
        {
            keyword: "opacity",
            description: "Sets transparency level",
            example: ".fade {\n    opacity: 0.5;\n}\n.hidden {\n    opacity: 0;\n}",
            category: "Visual Effects"
        },
        {
            keyword: "box-shadow",
            description: "Adds shadow effects",
            example: ".card {\n    box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n    box-shadow: 0 0 10px #ccc;\n}",
            category: "Visual Effects"
        },
        {
            keyword: "text-align",
            description: "Aligns text horizontally",
            example: ".center {\n    text-align: center;\n}\n.right {\n    text-align: right;\n}",
            category: "Typography"
        },
        {
            keyword: "line-height",
            description: "Sets space between lines",
            example: "p {\n    line-height: 1.5;\n    line-height: 24px;\n    line-height: 150%;\n}",
            category: "Typography"
        },
        {
            keyword: "z-index",
            description: "Sets stacking order",
            example: ".modal {\n    z-index: 1000;\n}\n.dropdown {\n    z-index: 10;\n}",
            category: "Positioning"
        },
        {
            keyword: "overflow",
            description: "Controls content overflow",
            example: ".container {\n    overflow: hidden;\n    overflow-x: scroll;\n    overflow-y: auto;\n}",
            category: "Layout"
        },
        {
            keyword: "cursor",
            description: "Sets mouse cursor appearance",
            example: ".button {\n    cursor: pointer;\n}\n.disabled {\n    cursor: not-allowed;\n}",
            category: "Interaction"
        },
        {
            keyword: "hover",
            description: "Pseudo-class for mouse hover",
            example: ".button:hover {\n    background-color: #007bff;\n    transform: scale(1.05);\n}",
            category: "Pseudo-classes"
        },
        {
            keyword: "active",
            description: "Pseudo-class for active state",
            example: ".button:active {\n    transform: scale(0.95);\n    background-color: #0056b3;\n}",
            category: "Pseudo-classes"
        },
        {
            keyword: "focus",
            description: "Pseudo-class for focused elements",
            example: "input:focus {\n    border-color: #007bff;\n    outline: none;\n    box-shadow: 0 0 5px rgba(0,123,255,0.5);\n}",
            category: "Pseudo-classes"
        }
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = keywordsData;
}