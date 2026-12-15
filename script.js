/* ============================================================
   Application Development and Emerging Technologies · Quiz data
   Each item: [question, [choiceA, choiceB, choiceC, choiceD], correctIndex]
   correctIndex: 0 = A, 1 = B, 2 = C, 3 = D
   ============================================================ */

const EXAMS = {
  prelim: {
    title: "Preliminary Examination",
    note: "Requirements gathering, use-case diagrams, emerging technologies",
    items: [
      ["This use-case diagram component indicates optional functionality under a certain use-case.",
        ["Extend relationship", "Subject boundary box", "Association relationship", "Generalization relationship"], 0],
      ["These are technologies with the potential to exert a considerable impact on a wide variety of settings.",
        ["Internet of Things (IoT)", "The Fourth Industrial Revolution", "Emerging Technologies", "Artificial Intelligence"], 2],
      ["Which requirement characteristic ensures that a requirement can be tested through inspection, analysis, or execution to confirm that it has been satisfied?",
        ["Traceable", "Complete", "Consistent", "Verifiable"], 3],
      ["Which Industry 4.0 building-block technology specifically enables decentralized analytics and real-time decision-making among connected physical devices?",
        ["Cloud Computing", "Augmented Reality", "Internet of Things (IoT)", "Big Data Analytics"], 2],
      ["Which characteristic of an emerging technology emphasizes the convergence of previously separate research streams that have moved beyond the purely conceptual stage?",
        ["Radical novelty", "Prominent impact", "Relatively fast growth", "Coherence"], 3],
      ["This information-gathering strategy is used when a large number of people from whom the information is needed to collect.",
        ["Joint Application Development (JAD) session", "Questionnaire", "Observation", "Interview"], 1],
      ["In requirements-gathering techniques, which method is specifically designed to improve immediate integration of information during data collection?",
        ["Joint Application Development (JAD) session", "Questionnaire", "Observation", "Interview"], 0],
      ["This is a statement of what the software system must perform which is written from the perspective of the needs of the client.",
        ["User requirement", "System requirement", "Analysis", "Design"], 0],
      ["This is a visual modeling language used for visualizing and documenting an object-oriented system.",
        ["Unified Modeling Language (UML)", "Flowchart", "Unity Modeling Language (UML)", "Inheritance"], 0],
      ["This is the process of cooperating with users to determine what requirements are needed to develop the software system.",
        ["Requirements analysis", "Requirements elicitation", "Modeling", "Requirements verification"], 1],
      ["These requirements specify what the software system has to perform.",
        ["System requirements", "Functional requirements", "Non-functional requirements", "User requirements"], 1],
      ["This use-case diagram component represents a role that interacts with a software system.",
        ["Use-case", "Subject boundary", "Generalization relationship", "Actor"], 3],
      ["Which stage of industrial revolution did electricity become the primary power source for machines and made them portable?",
        ["Industry 1.0", "Industry 2.0", "Industry 3.0", "Industry 4.0"], 1],
      ["In what stage of industrial revolution are the water and steam-powered machines developed to aid workers?",
        ["Industry 1.0", "Industry 2.0", "Industry 3.0", "Industry 4.0"], 0],
      ["Which UML diagram is used to summarize functional requirements of a system at a high level?",
        ["Class diagram", "Use-case diagram", "Activity diagram", "Sequence diagram"], 1],
      ["This defines that a requirement is possible to be implemented within system constraints.",
        ["Complete", "Necessary", "Feasible", "Consistent"], 2],
      ["These requirements specify the functional and non-functional requirements of a software system.",
        ["User requirements", "Operational requirements", "System requirements", "Performance requirements"], 2],
      ["Which requirements-gathering technique is used by analysts to monitor the current process of an organization?",
        ["Document Analysis", "Interview", "Questionnaire", "Observation"], 3],
      ["This use-case diagram component specifies that an actor interacts with the software system.",
        ["Subject boundary box", "Association relationship", "Generalization relationship", "Extend relationship"], 1],
      ["Which is NOT a potential actor of a use-case diagram for a library management system?",
        ["Librarian", "Student", "Administrator", "None of these."], 3],
      ["Which of the following is a functional requirement?",
        ["The system will store the user's passwords in the database using an Advanced Encryption Standard encryption algorithm.",
         "The users will log on to the system by providing a username and password at the login page.",
         "Both A and B.", "None of these."], 1],
      ["Which requirement is categorized as a security requirement?",
        ["The system shall only accept connections from the Spine Secure Proxy (SSP).",
         "The user-interface screen shall respond within five (5) seconds.",
         "Both A and B.", "None of these."], 0],
      ["What do project teams use to analyze the software system currently used by an organization?",
        ["Joint Application Development (JAD) session", "Document Analysis", "Interview", "Questionnaire"], 1],
      ["Which use-case diagram component represents the function of a software system?",
        ["Actor", "Use-case", "Subject boundary box", "Include relationship"], 1],
      ["What application can businesses benefit from machine learning and AI technologies without directly involving data scientists?",
        ["Embedding machine learning into chatbots and other types of applications",
         "Uncovering information in large data sets that can be sold to other companies",
         "Both A and B.", "None of these."], 0],
      ["Which requirements-gathering technique enables an analyst to collect data from a wide range of customers for an online shopping system?",
        ["Joint Application Development (JAD) session", "Observation", "Questionnaires", "Document analysis"], 2],
      ["This document lists the detailed requirements that are used to model the software system.",
        ["Interview report", "Requirements checklist", "Requirements definition report", "User acceptance testing"], 2],
      ["This is a tool used by analysts to determine if a requirement is actually required.",
        ["Requirements definition report", "Requirements management tool", "Requirements checklist", "Requirements specification document"], 2],
      ["Which is NOT a non-functional requirement for a hotel reservation system?",
        ["The system shall display available rooms on the check availability page.",
         "Every booking submission shall be updated in the system's common database every 10 seconds after each submission.",
         "The system shall synchronize the database to cloud every five (5) minutes.",
         "None of these."], 0],
      ["Which component of the use-case diagram represents the scope of a software system?",
        ["Use-case", "Association relationship", "Subject boundary box", "Generalization relationship"], 2],
      ["Which requirement is categorized as performance requirements?",
        ["The software shall send an automated e-mail to the user when s/he changes his/her password.",
         "The software shall send an automated e-mail to the user within one (1) second after s/he changes his/her password.",
         "Both A and B.", "None of these."], 1],
      ["Which of the following best describes augmented reality (AR)?",
        ["It turns physical objects into digital objects.",
         "It completely immerses users in a new digital environment.",
         "It overlays digital information on top of real-world items.",
         "It can achieve a human-level understanding of images."], 2],
      ["Which statement best describes use-cases?",
        ["These specify the procedural process within a system.",
         "These are suitable for modeling interfaces between two (2) systems.",
         "These specify the functionalities and the behavior that the system being developed should have.",
         "None of these."], 2],
      ["Which use-case diagram component is used to indicate that there is an optional change password function for the user when s/he views his/her profile?",
        ["Include relationship", "Use-case", "Extend relationship", "Generalization relationship"], 2],
      ["Which requirement addresses the operational requirements?",
        ["The system shall enable accountants to set the limits on overdue bills and maximum account balances.",
         "The system will operate in a Windows operating system platform.",
         "Both A and B.", "None of these."], 1]
    ]
  },

  midterm: {
    title: "Midterm Examination",
    note: "Design patterns and SOLID design principles",
    items: [
      ["This creational design pattern ensures that a class has only one (1) instance while providing a global access point to the instance.",
        ["Singleton Pattern", "Factory Method Pattern", "Builder Pattern", "Abstract Factory Pattern"], 0],
      ["This design principle suggests that flexible software are those with classes that rely on abstract classes or interfaces.",
        ["Single Responsibility Principle", "Open-Closed Principle", "Interface Segregation Principle", "Dependency Inversion Principle"], 3],
      ["Software is hard to change because every applied change will affect many parts of the software. Which characteristic of poor software design is described?",
        ["Rigidity", "Fragility", "Immobility", "Variety"], 0],
      ["This feature of design patterns describes the responsibilities and collaborations of elements that make up the design.",
        ["Pattern Name", "Problem", "Solution", "Consequences"], 2],
      ["The software modules are hard to reuse in another software because these cannot be extracted from the current software. Which characteristic of poor software design is described?",
        ["Rigidity", "Fragility", "Immobility", "Variety"], 2],
      ["This structural design pattern allows objects with incompatible interfaces to collaborate.",
        ["Adapter Pattern", "Bridge Pattern", "Composite Pattern", "Decorator Pattern"], 0],
      ["This design principle suggests that each software module should have only one (1) reason to change.",
        ["Single Responsibility Principle", "Open-Closed Principle", "Dependency Inversion Principle", "Interface Segregation Principle"], 0],
      ["This category of design pattern describes how communication happens between objects.",
        ["Creational Pattern", "Structural Pattern", "Behavioral Pattern", "Singleton Pattern"], 2],
      ["This design principle advises software engineers to avoid relying on things that they do not use.",
        ["Single Responsibility Principle", "Open-Closed Principle", "Interface Segregation Principle", "Dependency Inversion Principle"], 2],
      ["This design principle states that when there are new software requirements, the new behavior must be added by deriving a new class without modifying the existing class.",
        ["Single Responsibility Principle", "Open-Closed Principle", "Liskov Substitution Principle", "Interface Segregation Principle"], 1],
      ["This design principle suggests that all the derived classes of a base class should be able to perform the same behavior as their base class without negative side effects.",
        ["Single Responsibility Principle", "Open-Closed Principle", "Liskov Substitution Principle", "Interface Segregation Principle"], 2],
      ["This feature of a design pattern describes when to use the pattern.",
        ["Pattern Name", "Problem", "Solution", "Consequences"], 1],
      ["This category of design pattern describes how objects are composed into larger groups.",
        ["Creational Pattern", "Structural Pattern", "Behavioral Pattern", "Singleton Pattern"], 1],
      ["When applying changes to the software, unexpected parts of the software break. Which characteristic of poor software design is described?",
        ["Rigidity", "Fragility", "Immobility", "Variety"], 1],
      ["This behavioral design pattern suggests that when an object changes state, all of its dependents are notified automatically.",
        ["Iterator Pattern", "Observer Pattern", "Strategy Pattern", "Proxy Pattern"], 1],
      ["Which best describes the Iterator pattern?",
        ["It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to construct complex objects step by step.",
         "It allows developers to define a subscription mechanism to notify multiple objects.",
         "It allows developers to traverse elements of a collection without exposing its underlying representation."], 3],
      ["A payroll application consists of an Employee class that consists of methods belonging to multiple actors. This scenario violates which design principle?",
        ["Single Responsibility Principle", "Open-Closed Principle", "Liskov Substitution Principle", "Interface Segregation Principle"], 0],
      ["Which best describes the Flyweight pattern?",
        ["It allows developers to fit more objects into the available memory by having multiple objects share common parts of a state.",
         "It allows developers to construct complex objects step by step.",
         "It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to traverse elements of a collection without exposing its underlying representation."], 0],
      ["Which best describes the Prototype pattern?",
        ["It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to construct complex objects step by step.",
         "It allows developers to copy existing objects without making their code dependent on their classes.",
         "It allows developers to traverse elements of a collection without exposing its underlying representation."], 2],
      ["Which of the following is NOT a structural design pattern?",
        ["Bridge Pattern", "Strategy Pattern", "Composite Pattern", "Decorator Pattern"], 1],
      ["Which best describes the Proxy pattern?",
        ["It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to traverse elements of a collection without exposing its underlying representation.",
         "It allows developers to provide a substitute or placeholder for another object.",
         "It allows developers to construct complex objects step by step."], 2],
      ["A class named BankAccount is modified every time a new type of bank account is added. This scenario violates which design principle?",
        ["Single Responsibility Principle", "Open-Closed Principle", "Liskov Substitution Principle", "Dependency Inversion Principle"], 1],
      ["Which best describes the Factory Method pattern?",
        ["It defines an interface or abstract class for creating objects in a superclass but allows subclasses to alter the type of objects to be created.",
         "It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to construct complex objects step by step.",
         "It ensures that a class has only one instance while providing a global access point to the instance."], 0],
      ["Which of the following is NOT a structural design pattern?",
        ["Proxy Pattern", "Facade Pattern", "Flyweight Pattern", "Observer Pattern"], 3],
      ["Which best describes the Bridge pattern?",
        ["It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to split a large class into two (2) separate hierarchies: abstraction and implementation.",
         "It allows developers to construct complex objects step by step.",
         "It allows developers to traverse elements of a collection without exposing its underlying representation."], 1],
      ["Which best describes the Builder pattern?",
        ["It defines an interface or abstract class for creating objects in a superclass but allows subclasses to alter the type of objects to be created.",
         "It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to construct complex objects step by step.",
         "It ensures that a class has only one instance while providing a global access point to the instance."], 2],
      ["Which best describes the Decorator pattern?",
        ["It allows developers to produce families of related objects without specifying their concrete classes.",
         "It allows developers to construct complex objects step by step.",
         "It allows developers to attach new behaviors to objects by placing them inside special wrapper objects.",
         "It allows developers to traverse elements of a collection without exposing its underlying representation."], 2],
      ["Which of the following is NOT a structural design pattern?",
        ["Bridge Pattern", "Abstract Factory Pattern", "Decorator Pattern", "Facade Pattern"], 1],
      ["Which of the following is NOT a creational pattern?",
        ["Factory Method Pattern", "Prototype Pattern", "Adapter Pattern", "Builder Pattern"], 2],
      ["A high-level class named UserManager relies on the low-level class named EmailNotifier. This scenario violates which design principle?",
        ["Open-Closed Principle", "Liskov Substitution Principle", "Interface Segregation Principle", "Dependency Inversion Principle"], 3],
      ["The Interface Segregation Principle (ISP) promotes which of the following design practices?",
        ["Replacing interface usage with global variables for easier access",
         "Creating multiple small, client-specific interfaces instead of one large interface",
         "Grouping all methods into a single interface for convenience",
         "Forcing client classes to implement unused operations for consistency"], 1],
      ["The Composite Pattern simplifies working with tree-like structures by:",
        ["Forcing all objects to inherit a common concrete class",
         "Eliminating the need for interfaces in object hierarchies",
         "Preventing recursion when handling nested objects",
         "Allowing clients to treat individual and grouped objects uniformly"], 3],
      ["In the Prototype Pattern, why is cloning preferable to creating new objects directly?",
        ["It guarantees immutability of private fields.",
         "It prevents developers from creating subclasses.",
         "It avoids code dependency on object classes and handles private fields",
         "It forces the system to depend solely on global variables."], 2],
      ["The Liskov Substitution Principle (LSP) ensures that:",
        ["Subclasses can override base class methods even if they break functionality.",
         "Abstractions must always depend on implementation details.",
         "Derived classes remain interchangeable with their base class without side effects.",
         "Software systems must avoid using inheritance for shared behavior."], 2],
      ["A developer modifies a payroll application's calculatePay() method without realizing that the same method is also used by the reportHours() function, leading to incorrect HR reports. Which design principle would have prevented this issue?",
        ["Open-Closed Principle", "Single Responsibility Principle", "Interface Segregation Principle", "Dependency Inversion Principle"], 1]
    ]
  },

  prefinal: {
    title: "Pre-final Examination",
    note: "Software quality assurance, inspection, code review, prototyping",
    items: [
      ["These are automated code analysis tools that are often built-in into Integrated Development Environments (IDEs).",
        ["Git repositories", "Code wrappers", "Version repositories", "Code checkers"], 3],
      ["This is the degree to which a software product meets the specified requirements.",
        ["Software Quality Assurance", "Prototype", "Software Quality", "Software Artifact"], 2],
      ["Which approach is used by developers themselves to evaluate the codes manually in order to detect defects?",
        ["Programming Code Review", "Tool-Driven Code Review", "Developer-Driven Code Review", "Code Review Analysis"], 2],
      ["Which prototyping model creates prototypes that are improved according to the test results and then reused in new test cycles?",
        ["Evolutionary Prototyping", "Extreme Prototyping", "Rapid Prototyping", "Throwaway Prototyping"], 0],
      ["This approach allows developers to use automated code analysis programs that can detect defects within the source code.",
        ["Tool-Driven Code Review", "Developer-Driven Code Review", "Peer-to-Peer Code Review", "Programming Code Review"], 0],
      ["This is a set of activities that defines and assesses the adequacy of software processes to ensure quality in software.",
        ["Software Quality Assurance", "Software Prototyping", "Software Quality", "Software Artifact"], 0],
      ["This is a code inspection which does not rely on formal meetings but operates on tools and development process.",
        ["Developer-Driven Code Review", "Modern Code Review", "Pair Code Review", "Working Code Review"], 1],
      ["Which software inspection approach is used to identify any systematic defects in the process used for creating software products?",
        ["Fahren Inspection Methodology", "Structured Walkthrough", "Developer-Driven Inspection", "Fagan Inspection Methodology"], 3],
      ["These are things that have been documented and stored during the software development process.",
        ["Software prototypes", "Software artifacts", "Software reviews", "Requirements documents"], 1],
      ["This low-fidelity prototyping technique is used to create prototypes using papers.",
        ["Wireframing", "Storyboarding", "Rapid Prototyping", "Paper-Based Prototyping"], 3],
      ["Which refers to the process of building a preliminary software application model that displays the functionality of the product under development?",
        ["Software Quality Assurance", "Software Prototyping", "Software Artifact", "Software Engineering"], 1],
      ["This is a formalized peer review process for detecting and correcting defects in software artifacts.",
        ["Software Inspection", "Software Testing", "Software Quality", "Software Prototyping"], 0],
      ["This Fagan inspection activity gives the task to the moderator to verify if the software artifacts are ready for inspection.",
        ["Preparation", "Process Improvement", "Planning", "Rework"], 2],
      ["Who is responsible for answering the questions regarding the software artifacts under inspection?",
        ["Reader", "Moderator", "Author", "Tester"], 2],
      ["This person is responsible for leading the inspection team and taking care of logistics.",
        ["Reader", "Author", "Tester", "Moderator"], 3],
      ["Which of the following is NOT a direct method to improve software quality?",
        ["Software prototyping", "Software designing", "Software testing", "Software inspection"], 1],
      ["Which of the following is NOT an objective of prototyping software?",
        ["Evaluate the user interface design of the software.",
         "Verify the functionalities of the software.",
         "Identify the major software artifacts.",
         "Reduce the cost and time relative to building the actual software product."], 2],
      ["Which of the following defects CANNOT be found in a code during code inspection?",
        ["Variables that are not used in the code", "Missing or incomplete functions", "Incorrect use case design", "Wrong spelling and definition in comments"], 2],
      ["Which of the following is NOT a key reason for an organization to implement software quality assurance?",
        ["Limiting technical debt", "Certificate for the software", "Organization's reputation", "Testing software quality"], 3],
      ["What is the initial sequence of activities in the Fagan inspection process?",
        ["Planning - Preparation - Overview - Inspection meeting",
         "Preparation - Planning - Overview - Rework",
         "Planning - Overview - Preparation - Inspection meeting",
         "Preparation - Planning - Overview - Inspection meeting"], 2],
      ["Which is TRUE about modern code review?",
        ["It was developed by Michael Fagan.",
         "It is used to allow developers in modifying code simultaneously.",
         "It is a lightweight variant of a face-to-face code inspection.",
         "It is used to review the codes of a software tester."], 2],
      ["Which code reviewing approach is used by developers to detect defects in the security of the codes?",
        ["Tool-Driven Code Review", "Developer-Driven Code Review", "Pair Code Review", "Pull-Based Development"], 1],
      ["Which of the following is NOT an inspection type?",
        ["Process Inspection", "Code Inspection", "Design Inspection", "Test Plan Inspection"], 0],
      ["Which is NOT TRUE about the tool-driven code review approach for identifying defects in source code?",
        ["A code checker automatically checks the variables that are not used.",
         "A developer uses a code checker to verify if the code meets the defined requirements.",
         "A code checker checks if a method might return an exception.",
         "A developer uses a code checker to identify the defects in his/her code automatically."], 1],
      ["Which is NOT TRUE about the developer-driven code review approach?",
        ["An experienced developer reviews the code of other developers to ensure quality.",
         "A developer verifies the code of other developers if it complies with the project standards.",
         "The other developer reviews the code of other developers then rewrites it to ensure its quality.",
         "The developer first reviews and understands the code of other developers to form an opinion."], 2],
      ["Which value of software products is at risk when the software development process is inefficient?",
        ["Quality of the software", "Cost of the software", "Bugs in software", "No bugs will be detected"], 0],
      ["Which of the following is the foundation from which software quality is measured?",
        ["Hardware", "Design", "Programmer", "Software application"], 3],
      ["Which of the following statements describes the difference between Fagan inspection and structured walkthrough?",
        ["A Fagan inspection is led by a moderator, while the structured walkthrough is led by the author himself.",
         "Both are led by a trained moderator.",
         "A Fagan inspection is led by a trained moderator, while the structured walkthrough is led by a reviewer.",
         "Both are led by the author."], 0],
      ["Which of the following defects CANNOT be found in a software requirements document during an inspection meeting?",
        ["Spelling and grammar faults in the document", "Variables that are not used in the software code", "Unnecessary requirements", "Incomplete requirement statements"], 1],
      ["Which of the following statements is NOT TRUE about paper-based prototyping and wireframing?",
        ["Paper-based prototypes are based on carton and drawings, while wireframes are prototypes created using special wireframing program tools.",
         "Paper-based prototypes are created using papers, while wireframes are prototypes created using cartons.",
         "Paper-based prototypes are created using papers and pen, while wireframes are interactive prototypes that link different wireframe designs.",
         "Paper-based prototypes and wireframes are both types of throwaway prototyping."], 1],
      ["Which of the following is NOT an activity in the Fagan inspection process?",
        ["Moderator identifies inspector roles.", "Participants prepare for the meeting.", "Inspectors interview the clients.", "Author briefs participants on the information of materials."], 2],
      ["Which is NOT an activity in the Fagan inspection process?",
        ["Moderator verifies if software artifacts are ready for inspection.",
         "Moderator records the identified defects during meeting.",
         "Moderator will distribute the inspection materials to participants.",
         "Moderator identifies the defects in the process."], 3],
      ["Which of the following is NOT under the low-fidelity prototype level?",
        ["Prototypes created using cut papers", "Hand-drawn user interface in a paper", "Coded prototypes", "User interface designed in PowerPoint."], 2],
      ["Which of the following is the CORRECT sequence of a modern code review using a code reviewing tool?\n" +
       "I. Developer checks out a version from the repository and makes changes.\n" +
       "II. Reviewers review the changes in the submitted patch.\n" +
       "III. Reviewers accept the patch and send to verifier for testing and commit the changes to the version repository.\n" +
       "IV. Developer submits the changes for review.",
        ["II, III, I, IV", "III, II, IV, I", "I, IV, II, III", "II, IV, I, III"], 2],
      ["Which of the following is the CORRECT sequence of a modern code review using the pull request mechanism?\n" +
       "I. The developer submits the changes to the repository as a pull request.\n" +
       "II. The developer takes a clone of the code from the repository then makes changes.\n" +
       "III. The integrator integrates the changes with their own clone of code and makes the commit.\n" +
       "IV. The integrator examines the proposed changes.",
        ["II, I, IV, III", "I, II, III, IV", "II, IV, I, III", "I, III, IV, II"], 0]
    ]
  }
};

/* ============================================================
   Event-Driven Programming · Quiz data
   Each item: [question, [choiceA, choiceB, choiceC, choiceD], correctIndex]
   ============================================================ */

const EDP_EXAMS = {
  prelim: {
    title: "Preliminary Examination",
    note: "Delegates, events, and collections (Queue, Stack, ArrayList, SortedList, Hashtable)",
    items: [
      ["Which of the following methods is used to remove and return the value at the beginning of the queue?",
        ["RemoveQueue()", "Peek()", "Dequeue()", "Enqueue()"], 2],
      ["This interface allows you to determine the number of elements in a collection and copy them in a simple type of array.",
        ["IEnumerable", "ICollection", "IConvert", "IDictionary"], 1],
      ["This is usually known as a task initiator.",
        ["Function", "Exception", "Event", "Delegate"], 2],
      ["Which method returns the element's index value if found in the list object and will return the -1 if not found?",
        ["IndexOf()", "GetIndexOf()", "GetIndex()", "IndexValueOf()"], 0],
      ["This is known as an ordered collection of objects.",
        ["Hashtable", "Dictionary", "ArrayList", "Iterator"], 2],
      ["Which of the following is used to remove an event from a class?",
        ["-=", "--", "---", "=--"], 0],
      ["It is a type that safely encapsulates a method.",
        ["Event", "Inheritance", "Partial", "Delegate"], 3],
      ["Which of the following methods is used to delete an element in a SortedList by specifying a key?",
        ["Clear()", "ContainsKey()", "Remove()", "RemoveAt()"], 2],
      ["Which namespace contains several generic collection classes?",
        ["System.Generic.Collections;", "System.Collections.Standard.Generic;", "System.Collections.Generic;", "System.Generic;"], 2],
      ["Which of the following syntax is correct when declaring a delegate?",
        ["public delegate int delegateName[]();", "delegate string delegateName(){ };", "public delegate int delegateName();", "public delegate delegateName int();"], 2],
      ["This keyword is used to declare a delegate in a class.",
        ["new", "static", "delegate", "del"], 2],
      ["It can be accessed in the hashtable when a key is specified.",
        ["Iterator", "List", "Store", "Value"], 3],
      ["What method can be used to arrange the elements in the list object?",
        ["Peek()", "Sort()", "ListSort()", "Pop()"], 1],
      ["Which of the following classes represents the 'First In, First Out' collection of objects?",
        ["Queue", "Stack", "ArrayList", "BitArray"], 0],
      ["Which event accessors are similar to get and set accessors used with properties?",
        ["add-remove", "push-pop", "insert-delete", "enqueue-dequeue"], 0],
      ["This method is used to check if the SortedList contains the specified key that returns a boolean value true.",
        ["bool KeyValues", "bool Keys", "bool Contain()", "bool ContainsKey()"], 3],
      ["Which of the following syntax is correct when instantiating delegates?",
        ["DelegateName dn = new DelegateName(ClassName.MethodName);", "DelegateName dn; dn(ClassName.MethodName);", "DelegateName dn = ClassName;", "DelegateName dn = new DelegateName();"], 0],
      ["Which of the following is in the correct format in declaring a generic Queue?",
        ["Queue<T> varName = new Queue<T>();", "Queue<T> varName = new Queue();", "Queue varName = new Queue<T>;", "Queue(T) varName = new Queue<>(T);"], 0],
      ["Which of the following syntax is correct when declaring a simple event class?",
        ["public static event eventName;", "public static delegateName eventName;", "public static event delegateName eventName;", "Public static event DelegateName;"], 2],
      ["Which of the following codes is used to remove an event?",
        ["ClassName.EventName -= new DelegateName(ClassName.StaticMethod);", "ClassName.EventName = new DelegateName(ClassName.StaticMethod);", "ClassName.EventName -= DelegateName.MethodName;", "ClassName.EventName -= ClassName.StaticMethod;"], 0],
      ["Which of the following syntax is used to add an object in the stack collection?",
        [`Stack objStack = new Stack(); objStack.Add("Ball");`, `Stack objStack = new Stack(); objStack.Enqueue("Ball");`, `Stack objStack = new Stack(); objStack.Push("Ball");`, `Stack objStack = new Stack(); objStack.Peek("Ball");`], 2],
      [`Which statement should you add to display "Good morning"?\n` +
       `ArrayList greetingList = new ArrayList();\n` +
       `greetingList.Add("Good afternoon");\n` +
       `greetingList.Add("Good evening");\n` +
       `greetingList.Add("Good morning");\n` +
       `greetingList.Add("Good day");`,
        ["Console.Write(greetingList[1]);", "Console.Write(greetingList[2]);", "Console.Write(greetingList[3]);", "Console.Write(greetingList[0]);"], 1],
      ["Which of the following codes is correct in adding an item in SortedList?",
        [`srtLst = Add("Banana");`, `srtLst.Add("Mike",24);`, `srtLst = Add("Coffee", 98);`, `srtLst.Add(95);`], 1],
      [`What will be the output once the code below is compiled and executed?\n` +
       `public void AddToHash()\n{\n    hashItem.Add("Coffee", 8);\n    hastItem.Add("Sugar",25);\n}\n` +
       `public void RemoveToHash()\n{\n    string varValue = "Apple";\n    if(hashItem.ContainsKey(varValue))\n    {\n        Console.WriteLine("Removed");\n    }else\n    {\n        Console.WriteLine("Not Available!");\n    }\n}`,
        ["Removed", "Not Available!", "Syntax Error", "FormatException"], 1],
      ["Which of the following is dynamic since items can be added and removed from the specified index location?",
        ["foreach loop", "One-dimensional array", "ArrayList class", "Two-dimensional array"], 2],
      [`Which of the following outputs is correct when you compile the program?\n` +
       `public delegate string DelStringValue(string val);\n` +
       `public string GetFullName(string fullName)\n{\n    return fullName;\n}\n` +
       `private void btnConfirm_Click(object sender, EventArgs e){\n` +
       `    DelStringValue stringVal = new DelStringValue(GetFullName);\n` +
       `    Console.WriteLine(stringVal("James Cruz"));\n}`,
        ["James Cruz", "The variable 'ex' is declared but never used.", "Format Exception", "No overload for 'Form1.GetFullName(string)' matches delegate 'DelTotal'"], 0],
      ["Which of the following has the CORRECT general syntax of defining an array?",
        ["ArrayList names = new ArrayList;", "ArrayList names = ArrayList();", "ArrayList names = new ArrayList();", "ArrayList names = ArrayList;"], 2],
      ["Which method is used to remove the specified element by calling its index in SortedList?",
        ["void RemoveAt(int index)", "void Remove(int index)", "void Clear(int index)", "void Dequeue(int index)"], 0],
      ["Which of the following syntax is CORRECT in adding an object in an ArrayList?",
        [`ArrayList varList = new ArrayList(); varList.Add("Cake");`, `ArrayList varList = new ArrayList(); varList.Push("Cake");`, `ArrayList varList = new ArrayList(); varList.Pop("Cake");`, `ArrayList varList = new ArrayList(); varList.Insert("Cake");`], 0],
      ["Which of the following statements is TRUE when using a delegate class to encapsulate the methods?",
        ["A delegate cannot be invoked; it can only be declared and instantiated.", "A delegate can call any method as long as its signature matches.", "A class that implements a delegate can implement all the methods associated with it.", "A delegate can implement a method only once; otherwise, a generic delegate is used."], 1],
      [`What will be the output when the program is compiled?\n` +
       `public delegate strVal DelValues<strVal>(strVal arg);\n` +
       `private void btnValidate_Click(object sender, EventArgs e)\n{\n` +
       `    DelValues<string> studCourse = new DelValues<string>(Info.GetCourse);\n` +
       `    Console.WriteLine(studCourse("BSIT"));\n}`,
        ["No overload for 'Form1.GetCourse(string)' matches delegate DelValues", "The variable 'Val' is declared but never used.", "BSIT", "The delegate cannot accept a string argument."], 2],
      [`What will be the output when the program is compiled and executed, assuming the method signatures match the delegate?\n` +
       `public delegate Val DelValues<Val>(Val arg);\n` +
       `private void btnShow_Click(object sender, EventArgs e)\n{\n` +
       `    DelValues<string> fullName = new DelValues<string>(Info.GetFullName);\n` +
       `    DelValues<int> totalAmount = new DelValues<int>(Compute.GetTotalAmount);\n` +
       `    Console.Write(fullName("Paul Cruz") + " ");\n` +
       `    Console.Write(totalAmount(230));\n}`,
        ["Paul Cruz 230", "No overload for 'Form1.GetFullName(string)' matches delegate DelValues", "No overload for 'Form1.GetTotalAmount(string)' matches delegate DelValues", "The variable 'Val' is declared but never used."], 0],
      ["Which of the following codes is correct when adding an event?",
        ["EventName = new DelegateName(ClassName.StaticMethod);", "EventName +=(ClassNAme.StaticMethod);", "EventName += new DelegateName(ClassName.StaticMethod);", "EventName += DelagateName.ClassName;"], 2],
      ["Which of the following syntax is correct in declaring a generic delegate?",
        ["public delegate DelegateName<X>(int arg);", "public delegate A DelegateName<A>(X arg);", "public delegate A DelegateName<>();", "public delegate Y DelegateName<Y>(Y arg);"], 3],
      [`Which of the following syntax is correct when using the methods add and remove?\n` +
       `public DelegateName delName;`,
        ["public event DelegateName EventName { add { delName += value; } remove { delName -= value; } }",
         "public event EventName { add { delName += value; } remove { delName -= value; } }",
         "public event DelegateName() { add(delName += value); remove(delName -= value); }",
         "public event DelegateName EventName() { add(delName += value); remove(delName -= value); }"], 0]
    ]
  },

  midterm: {
    title: "Midterm Examination",
    note: "Exceptions and multithreading",
    items: [
      ["This exception occurs when the format of the argument is invalid.",
        ["InvalidFormatException", "StackOverflowException", "FormatException", "OutOfFormatException"], 2],
      ["In this thread state, the thread is created within the CLR but is not in progress.",
        ["Ready", "Unstarted", "WaitSleepJoin", "Blocked"], 1],
      ["What does CLR stand for?",
        ["Computer Language Running", "Common Language Runtime", "Common Languages Running", "Computer Languages Runtime"], 1],
      ["Which basic type of exception is user program-generated?",
        ["ArithmeticException", "ApplicationException", "SystemException", "ThreadException"], 1],
      ["Which exception is thrown when the available memory is too low to accommodate?",
        ["LowMemoryException", "OverflowException", "IndexOutOfRangeException", "OutOfMemoryException"], 3],
      ["What property is used to get the value that contains the states of the recent thread?",
        ["Priority", "ThreadState", "CurrentThread", "IsAlive"], 1],
      ["A thread is in this state when waiting for a resource or I/O operations.",
        ["Ready", "Blocked", "Unstarted", "Stopped"], 1],
      ["This is the first thread to be performed in a process.",
        ["Parent Thread", "Child Thread", "Main Thread", "Start Thread"], 2],
      ["This is used to return the currently executing thread.",
        ["CurrentThread", "Running", "IsBackground", "Name"], 0],
      ["Which of the following keywords still executes the given statement even if the exception is thrown or not?",
        ["goto", "return", "finally", "catch"], 2],
      ["Which of the following exceptions is thrown when an argument inside the method is invalid?",
        ["InvalidException", "ArgumentException", "InvalidMethodException", "InvalidArgumentException"], 1],
      ["Which of the following properties is used to get or set a value that indicates whether the thread is a background thread or not?",
        ["CurrentThread", "IsBackground", "BackgroundThread", "BackgroundState"], 1],
      ["Which namespace includes the Thread class?",
        ["System.Multithread", "System.Threading", "System.Multithread.Thread", "System.Threaded"], 1],
      ["This thread state indicates that a thread is at the time of execution after invoking its Start method.",
        ["Ready", "Running", "Started", "WaitSleepJoin"], 1],
      ["This exception occurs when attempting to index an array through an index that is greater than the maximum length of the index.",
        ["IndexOutOfRangeException", "IndexRangeException", "ArgumentRangeException", "FormatRangeException"], 0],
      ["Which of the following statements is TRUE about exceptions?",
        ["These are used to create and control threads in a system.", "These contain child exception.", "The finally keyword can transfer control using break in handling exceptions.", "All exception types are subclasses in the built-in class, Exception."], 3],
      ["Which of the following statements is TRUE about customized exception?",
        ["It inherits the Exception class.", "It uses a method to set the string message.", "It cannot be thrown but can be called in the catch keyword.", "It contains a child thread for its process."], 0],
      ["Which of the following syntax is used in instantiating a ThreadStart?",
        ["ThreadStart ts = new ThreadStart(methodName);", "ThreadStart ts = new Thread(methodName);", "ThreadStart ts = Thread(methodName);", "ThreadStart ts = CurrentThread();"], 0],
      ["Which of the following statements is TRUE when using a Thread class?",
        ["It is an independent execution unit containing a piece of code.", "The first thread in a process to be performed is known as the parent thread, which is followed by main thread.", "It can only be paused and destroyed.", "It uses a class named ThreadStarted.Name to run the program."], 0],
      ["Which of the following statements assigns a name to a thread?",
        [`thread1 = "My First Thread";`, `Name = "My First Thread";`, `thread1.Name("My First Thread");`, `thread1.Name = "My First Thread";`], 3],
      [`What is the output of the following code?\n` +
       `public int GetSum(int num1, int num2)\n{\n    return num1 + num2;\n}\n` +
       `public void ValidateSum()\n{\n    try\n    {\n        Console.WriteLine("Total: " + GetSum(10,5));\n    }\n    catch(Exception ex)\n    {\n        Console.WriteLine("Error");\n    }\n}`,
        ["Error", "Total: 15", "Invalid Input", "ArithmeticException"], 1],
      ["Which of the following is the correct format when manually throwing an exception?",
        ["throw new FormatException;", "throw FormatException();", "throw FormatException{};", "throw new FormatException();"], 3],
      ["This method is used to pause a thread for the stated number in milliseconds.",
        ["Thread _threadA = new Thread(new ThreadStart(methodA)); Thread.Sleep(200);", "Thread _threadA = new Thread(new ThreadStart(methodA)); Thread.Snooze(200);", "Thread _threadA = new Thread(new ThreadStart(methodA)); Thread.Pause(200);", "Thread _threadA = new Thread(new ThreadStart(methodA)); Thread.Timer(200);"], 0],
      ["Which of the following is the correct syntax to begin a thread?",
        ["Thread _myThread = new Thread(new ThreadStart(Method1)); _myThread.Begin();", "Thread _myThread = new Thread(new ThreadStart(Method1)); _myThread.Start();", "Thread _myThread = new Thread(new ThreadStart(Method1)); _myThread.Initialize();", "Thread _myThread = new Thread(new ThreadStart(Method1)); _myThread.Interrupt();"], 1],
      [`What is the output of the following code?\n` +
       `try\n{\n    Console.WriteLine("Value: " +" ");\n}\ncatch(Exception ex)\n{\n    Console.WriteLine("Null Error");\n}`,
        ["Null Error", "ArgumentNullException", `" "`, "Value:"], 3],
      [`What is the output of the following code?\n` +
       `try\n{\n    int x = 20; int y = x / 5;\n    Console.WriteLine("Total: " + y);\n}\nfinally\n{\n    Console.WriteLine(" End! ");\n}`,
        ["Total: 4", "End!", "Total: 4 and then End!", "20"], 2],
      [`What is the output of the following code?\n` +
       `int zero = 0;\ntry\n{\n    int result = 5 / 3;\n}\ncatch(Exception ex)\n{\n    Console.WriteLine("\\nException: {0}", ex.Message);\n}`,
        ["Result: 1", "Exception: DivideByZeroException", "Exception: ArgumentException", "None of the above"], 3],
      ["Which of the following statements is TRUE about multithreading?",
        ["It is a feature that allows an application to have more than one (1) execution at the same time.", "In multithreading, RAM serves each thread or a given time interval in a round-robin fashion.", "It requires inheriting the AbortException.", "All of the above."], 3],
      ["Which of the following is the correct syntax for setting the name of the current thread?",
        ["Thread.GetCurrentThread = threadName;", "Thread.Name = threadName;", `Thread.CurrentThread.Name = "Main Thread";`, "None of the above."], 2],
      ["Which of the following is the correct syntax to stop calling another thread unless the current thread terminates?",
        ["_threadA.Start(); _threadB.Start(); _threadA.Join(); _threadB.Join();",
         "_threadA.Start(); _threadB.Start(); _threadA.Terminat; _threadB.Terminate();",
         "_threadA.Start(); _threadB.Start(); _threadA.Stop(); _threadB.Stop();",
         "_threadA.Start(); _threadB.Start(); _threadA.Wait(); _threadB.Wait()"], 0],
      [`What is the output of the following code?\n` +
       `try\n{\n    int x,y; y = Convert.ToInt32("p1"); x = 5 / y;\n    Console.WriteLine("Correct");\n}\ncatch(FormatException ex)\n{\n    Console.Write("FormatException");\n}\nfinally\n{\n    Console.Write("X");\n}`,
        ["FormatException", "CorrectX", "FormatExceptionX", "CorrectFormatExceptionX"], 2],
      ["Which of the following statements is TRUE about the life cycle of a thread?",
        ["The lowest priority Started thread enters the Stopped state.", "In life cycle of a thread, the Blocked thread returns to the Unstarted state after the I/O operations are complete so it can resume execution.", "A sleeping thread returns to the Started state when the specified sleep duration expires.", "A new thread begins its life cycle in the Started state."], 2],
      [`What is the output of the following code?\n` +
       `try\n{\n    string num = "";\n    int getNumVal = Convert.ToInt32(num);\n    Console.WriteLine("Value: " + getNumVal);\n}\n` +
       `catch(DivideByZeroException ex)\n{\n    Console.WriteLine("Null Value");\n}\n` +
       `catch(FormatException fe)\n{\n    Console.WriteLine("Invalid Format");\n}`,
        ["Invalid Format", "Null Value", `Value: " "`, "Null Value, then Invalid Format"], 0],
      ["Which of the following syntax is correct in creating a custom exception?",
        ["class NumberFormatException: Exception { public NumberFormatException(){ } }", "class NumberFormatException { NumberFormatException(){ } }", "class Exception { public void NumberFormatException(){ } }", "class Exception: NumberFormatException { }"], 0],
      ["Which of the following is the correct syntax to withdraw an abort request for the ongoing thread?",
        [`catch(ThreadAbortException ex) { if((int)ex.ExceptionState == 0) { Thread.Reset(); } }`,
         `catch(ThreadAbortException ex) { if((int)ex.ExceptionState == 0) { Thread.ResetAbort(); } }`,
         `catch(ThreadAbortException ex) { if((int)ex.ExceptionState == 0) { Thread.Abort(); } }`,
         `catch(ThreadAbortException ex) { if((int)ex.ExceptionState == 0) { Thread.Rest(); } }`], 1]
    ]
  },

  prefinal: {
    title: "Pre-final Examination",
    note: "File streams, System.IO, and assemblies",
    items: [
      ["Which of the following .NET classes is used to create a byte-oriented stream attached to a file?",
        ["File class", "Flush", "FileStream", "Seek"], 2],
      ["This section of an assembly contains information about the data types of the program that are being used.",
        ["Manifest", "Metadata", "Private", "Public"], 1],
      ["It determines the location of the next read/write operation to take place on the file.",
        ["File pointer", "Location", "Stream", "Directory"], 0],
      ["This namespace contains classes that allow reading and writing files.",
        ["System.File", "System.IO", "System.Data.File", "System.Data"], 1],
      ["This section of an assembly consists of name, version number, and type of mapping information.",
        ["Manifest", "Metadata", "Namespace", "Cache"], 0],
      ["This property is used to get the size of the stream.",
        ["size", "index", "length", "count"], 2],
      ["This assembly can only be used within the software package that is intended to be used.",
        ["Protected Assembly", "Private Assembly", "Public Assembly", "Shared Assembly"], 1],
      ["Which of the following types of stream refers to the objects where the data is written?",
        ["Object stream", "Output stream", "Data stream", "Input stream"], 1],
      ["These files contain compiled code targeted at the .NET Framework?",
        ["Enumerations", "Assemblies", "Packages", "Namespaces"], 1],
      ["Which of the following properties returns true if the stream can be written?",
        ["Write", "IsWritten", "CanWrite", "AllowWrite"], 2],
      ["These represent a source that provides a sequence of bytes such as an I/O device.",
        ["Streams", "Files", "Assemblies", "Readers"], 0],
      ["This method releases the system resources that are allocated when it ends the file.",
        ["Release()", "Read()", "Flush()", "Close()"], 3],
      ["This FileMode opens the existing file and trims the content that already exists.",
        ["FileMode.Trim", "FileMode.Truncate", "FileMode.Exist", "FileMode.Read"], 1],
      ["Which of the following file extensions is intended for reusable components?",
        [".exe", ".dll", ".mdf", ".sln"], 1],
      ["This parameter determines how the file needs to be opened.",
        ["FileMode", "FileStream", "StreamWriter", "StreamReader"], 0],
      ["Which of the following syntaxes can write a string value into the stream?",
        ["public override bool Write (bool value);", "public override bool Write (string value);", "public override string Write (File value);", "public override void Write (string value);"], 3],
      ["This syntax can be used to retrive or set a value which determines the stream's time to read before timing out.",
        ["public virtual int ReadTimeout { get; set; }", "public virtual int Timeout { get; set; }", "public virtual int Read { get; set }", "Public virtual int ReadTimer { get; set;}"], 0],
      ["Which syntax initializes a new instance of the StreamWriter class for a stated name of file to write to?",
        ["public bool StreamWriter (string path);", "public StreamWriter (bool path);", "public StreamWriter (string path);", "public string StreamWriter (string path);"], 2],
      ["Which of the following codes retrieves a value that the current stream supports seeking?",
        ["public override string seek { set; }", "public override bool CanSeek { get; }", "public override bool CanSeek { get; set }", "public override string seek{ get; }"], 1],
      ["Which of the following is the CORRECT syntax to read content from the input stream?",
        ["int val = streamReader(); Console.WriteLine(val);", "int val = ReadByte(); Console.WriteLine(val);", "int val = Read(); Console.WriteLine(val);", "int val = streamReader.Read(); Console.WriteLine(val);"], 3],
      ["Which of the following statements is TRUE about assemblies?",
        ["These are files that contain projects for the .NET Framework.", "These have three (3) types that can be identified: private assembly, protected assembly, and shared assembly.", "These can only be compiled in the .dll file extension.", "These have two (2) sections that include information about the data types of the program and hold the information of the assembly."], 3],
      ["Which of the following codes retrieves the length of the stream?",
        ["public abstract long length{ get; set; }", "public abstract string length { get; set; }", "public abstract long length { get; }", "public abstract length { }"], 2],
      ["Which of the following statements is TRUE about private assembly?",
        ["It can only be used within the software package.", "It requires registry entries to use in the program.", "It will encounter an error if there are two (2) assemblies that have the same class name.", "None of the above"], 0],
      ["This code specifies the name of the file to be opened.",
        ["StreamWriter(string fileName)", "StreamReader(string fileName)", "StreamReader(Stream stream, string FileName)", "StreamWriter(Stream stream, string fileName)"], 1],
      ["Which of the following codes retrieves the value that the current stream supports reading?",
        ["public override bool CanRead{ get; }", "public override string Canread { get; set; }", "public override bool GetRead { get; };", "public override string GetRead { get; set; }"], 0],
      ["Which syntax is used to create a character-based output stream?",
        ["StreamWriter(Stream stream)", "StreamWriter(string fileName)", "StreamWriter(bool stream)", "StreamWriter(File file)"], 0],
      ["Which of the following codes instantiates a StreamReader?",
        [`StreamReader varStream = new StreamReader("TextFile.txt")`, "StreamReader varStream;", `StreamReader = new Stream("File.txt");`, "StreamReader str = new Stream();"], 0],
      ["Which syntax clears all buffers for the current writer and causes any buffered data to be written to the stream?",
        ["public override void Close ();", "public override void Flush ();", "public override void Clear ();", "public override void Remove ();"], 1],
      ["This syntax can be used to retrieve the value that will determine the current stream time out.",
        ["public virtual bool CanTimeout { get; set}", "public virtual bool CanTimer( get; set; ){ }", "public virtual bool Timeout { get; }", "public virtual bool CanTimeout { get; }"], 3],
      ["Which of the following lines of code retrieves a value even if the current stream supports reading or not?",
        ["public abstract bool CanRead () { get; set; }", "public abstract bool Read () { set; }", "public abstract bool CanRead { get; }", "public abstract bool Read() { get; set; }"], 2],
      ["Which method reads a block of bytes from the current stream into a byte array?",
        ["public override int Read(byte[] arr, int offset, int count)", "public override int GetRead(byte[] arr, int offset, int count)", "public override int Read(){ byte[] arr, int offset, int count}", "public override int ReadByte()"], 0],
      ["Which of the following is the correct syntax for creating a FileStream object to open or create a file using the System.IO namespace?",
        ["FileStream(FileMode fileMode)", "FileStream()", "FileStream(File file, string fileName)", "FileStream(string fileName, FileMode fileMode)"], 3],
      ["Which of the following codes retrieves a value that the current stream supports writing?",
        ["public override bool Write(get;)", "public override bool Writing( get; )", "public override bool CanWrite{ get; }", "public override bool GetWrite{ get; }"], 2],
      ["Which of the following FileStream methods is used to move the file pointer to a specific location in the stream?",
        ["long Seek(long varNum, SeekOrigin position)", "long Seek(SeekOrigin)", "long Seek(long position)", "long Seek(SeekOrigin, long n)"], 0],
      ["Which of the following statements is TRUE when using shared assemblies?",
        ["Shared assemblies can only be used within a software package.", "Shared assemblies have security precautions when they are used since any other software can access the file.", "Shared assemblies do not require registry entries.", "Shared assemblies do not require a unique name."], 1]
    ]
  }
};

/* ============================================================
   Data and Digital Communications · Quiz data
   Each item: [question, [choiceA, choiceB, choiceC, choiceD], correctIndex]
   ============================================================ */

/* Choice sets that repeat across several questions */
const DC_C = {
  topo:   ["Point-to-Point", "Point-to-Multipoint", "Multidrop", "Bus"],
  mod:    ["Amplitude Modulation", "Frequency Modulation", "Phase Modulation", "Digital Modulation"],
  hist:   ["Telegraph", "Radio", "Telephone", "Cellphone"],
  dev:    ["Source Encoder", "Transmitter", "Receiver", "Sink"],
  dcDef:  ["This means communication through data bits in which it is decoding information into a binary code and transmitting it in the form of a signal.",
           "It is a representation of the conditions and parameters affecting the transmission and processing of information.",
           "It refers to the exchange of data between a source and a receiver in a network.",
           "This type of noise occurs in electrical conductors and is caused by the thermal agitation of the charges in the material."],
  roleA:  ["It generates the information.",
           "It converts the information into an electrical form called message signal.",
           "It is used to convert the message signal into a form acceptable to the channel.",
           "It is the path or link that connects the transmitter and the receiver."],
  roleB:  ["It is the path or link that connects the transmitter and the receiver.",
           "It performs an inverse function of that of the transmitter to recover the message signal.",
           "It converts the electrical signal back to a form acceptable to the receiver.",
           "It is the user of the information generated by the source."],
  sig:    ["This is represented as a sine wave.",
           "This is represented as a square wave.",
           "It completes a pattern within a measurable time frame and repeats that pattern over subsequent identical periods.",
           "It changes without exhibiting a pattern or cycle that repeats over time."],
  conv:   ["This process converts analog amplitudes to discrete levels.",
           "This layer the discrete signal in the analog signal with less margin of error.",
           "This converts discrete signals into highs and lows, making these the binary equivalent of a time-bound discrete signal.",
           "This decreases as it travels along a transmission medium."],
  noise:  ["The strength of a signal decreases as it travels along a transmission medium.",
           "It is usually defined as an unwanted signal that is superimposed on a desired signal.",
           "It refers to the change or alteration of an object.",
           "It is the ratio of the magnitude of the signal to that of the noise."],
  iface:  ["Universal Serial Bus", "Fire Wire", "Thunderbolt", "Fibre Channel"],
  csma:   ["Carrier Sense", "Multiple Access", "Collision Detection", "Cooldown Determination"],
  media:  ["Bandwidth", "Radiation", "Noise Absorption", "Attenuation"],
  txType: ["Asynchronous", "Synchronous", "Guided", "Unguided"],
  measure:["It is a measure of delay.",
           "It is the amount of data (number of bits) can be transmitted per second.",
           "It refers to the number of signal or symbol changes that occur per second.",
           "It is the amount of data that enters and goes through a system."],
  csmaDef:["Each station on the LAN continually listens to (tests) the cable for the presence of a signal before transmitting.",
           "Many computers are attempting to transmit and compete for the opportunity to send data.",
           "When a collision is detected, the stations will stop transmitting and wait a random length of time before retransmitting the data.",
           "It tries to avoid them by having each computer signal its intention to transmit before transmitting."],
  guided: ["It enables the transfer of information between two or more points that are connected by an electrical conductor.",
           "It does not require physical links between two or more devices.",
           "It is the metal rod or dish that catches radio waves and turns them into electrical signals.",
           "It is the range of frequencies contained by a signal."],
  serial: ["Data bits are organized in a specific order since they can only be sent one after another.",
           "Multiple data bits are transmitted over multiple channels at the same time.",
           "It is used when data is transmitted as individual characters.",
           "It is used to transmit large blocks of data at a time."],
  wave:   ["This type of propagation employs the use of large antennas order of which is equivalent to the wavelength of the waves and uses the ground or Troposphere for its propagation.",
           "This wave makes use of ionosphere which is the ionized part of the earth's upper atmosphere.",
           "This is used for a Line of Sight communication (LoS).",
           "The receiver recovers the separate signals."],
  mux:    ["It is partitioned into multiple frequency blocks called channels that are assigned to users who can use these channels simultaneously without interference from each other.",
           "It is divided into non-overlapping time slots that are assigned to users in which transmissions are staggered using a round-robin method to schedule the transmissions.",
           "It is where the output signal, which appears like noise, occupies more bandwidth than the original signal.",
           "It means that each station on the LAN continually listens to (tests) the cable for the presence of a signal before transmitting."],
  comp:   ["It deals with voltages, line capacitance, and other electrical issues.",
           "It deals with items such as the connector or plugs description.",
           "It deals with the function of each pin used in an interface.",
           "It describes how the circuits are used to perform an operation."],
  ifDef:  ["It is an 8-pin connector in which it can be found as the primary connector on the newer versions of Apple's iPhone.",
           "This interface is used due to its high-speed connection that is mostly found in networks that require large amounts of peripheral storage.",
           "It is a digital interface that uses a standardized connector (plug) for all serial and parallel type devices which provides a digital interface and known for being hot pluggable.",
           "It supports data transfer rates up to billions of bits per second, but it can support the interconnection of up to 126 devices only."],
  proto:  ["Internet Control Message Protocol", "User Datagram Protocol", "Address Resolution Protocol", "Dynamic Host Configuration Protocol"],
  netSvc: ["Virtual Private Network", "Network Address Translation", "User Datagram Protocol", "Address Resolution Protocol"],
  switchT:["Space-Division", "Time-Division", "Time and Space Division", "Structure Division"],
  tcpHow: ["The TCP header includes a port address that indicates a particular application on a machine.",
           "The TCP software can also dissolve a connection after all the data has been sent and received.",
           "The TCP header includes a field called the Window value, that allows the receiver to tell the sender to slow down.",
           "The multiplexing can be done by creating a different connection that has a port number different from a previous connection."],
  swA:    ["The paths in the circuit are separated from one another spatially.",
           "It uses time-division multiplexing inside a switch.",
           "It combines the two results in switches that are optimized both physically (the number of crosspoints) and temporally (the amount of delay).",
           "A switch used in a packet-switched network has a different structure from a switch used in a circuit-switched network."],
  pkt:    ["It performs the physical and data-link functions of the packet switch.",
           "First, the outgoing packets are queued, then the packet is encapsulated in a frame, and finally, the physical-layer functions are applied to the frame to create the signal to be sent on the line.",
           "It performs the functions of the network layer.",
           "The most difficult task in a packet switch is to move the packet from the input queue to the output queue."],
  dhcp:   ["It is another small but important protocol that is used to support TCP/IP networks.",
           "It is the most popular protocol that handles dynamic IP assignment.",
           "It lets a router represent an entire local area network to the Internet as a single IP address.",
           "It is a data network connection that makes use of the public telecommunications infrastructure but maintains privacy using a tunneling protocol and security procedures."]
};

const DC_EXAMS = {
  prelim: {
    title: "Preliminary Examination",
    note: "Communication basics, topologies, modulation, noise, and signals",
    items: [
      ["In this topology, one node is connected to multiple nodes, each in a point-to-point manner.", DC_C.topo, 1],
      ["This is the process of converting data into radio waves by adding information to an electronic or optical carrier signal.",
        ["Sampling", "Quantizing", "Encoding", "Modulation"], 3],
      ["It is the modulation technique in which the carrier phase varies based on analog baseband information signal to be transmitted in a wireless medium.", DC_C.mod, 2],
      ["It is an instrument designed for the simultaneous transmission of human voice.", DC_C.hist, 2],
      ["This type of noise is caused by natural phenomena such as lightning discharge in thunderstorms and other electrical disturbances that occur in nature.",
        ["Atmospheric", "Thermal", "Shot", "Extraterrestrial"], 0],
      ["It is like the multidrop topology except that there is no master-slave relationship in which all nodes are peers.",
        ["Point-to-Point", "Point-to-Multipoint", "Tree", "Bus"], 3],
      ["It is the transmission of electric current projected into space in the form of waves.", DC_C.hist, 1],
      ["It is the modulation technique in which the carrier amplitude varies based on analog baseband information signal to be transmitted in a wireless medium.", DC_C.mod, 0],
      ["It is the modulation technique in which the carrier frequency varies based on analog baseband information signal to be transmitted in a wireless medium.", DC_C.mod, 1],
      ["In network coverage, this network interconnects LANs in a campus or city area.",
        ["Metropolitan Area Network", "Local Area Network", "Wide Area Network", "Personal Area Network"], 0],
      ["In data communication, this device converts the information into an electrical form called message signal.", DC_C.dev, 0],
      ["In data communication, this device is used to convert the message signal into a form acceptable to the channel.", DC_C.dev, 1],
      ["In this topology, all nodes are interconnected by a single link with one node; the master node and the other nodes are secondary or slave nodes.", DC_C.topo, 2],
      ["It revolutionized long-distance communication by sending electric signals in Morse code in between two stations.", DC_C.hist, 0],
      ["In data communication, this device performs to recover the message signal.", DC_C.dev, 2],
      ["Which of the following statements best describes the 'source encoder'?", DC_C.roleA, 1],
      ["Which of the following statements best describes 'sink'?", DC_C.roleB, 3],
      ["Which of the following statements best describes 'source'?", DC_C.roleA, 0],
      ["Which of the following statements best describes digital communication?", DC_C.dcDef, 0],
      ["Which of the following statements best describes data communication?", DC_C.dcDef, 2],
      ["Which of the following statements best describes encoding?", DC_C.conv, 2],
      ["Which of the following statements best describes noise?", DC_C.noise, 1],
      ["Which of the following statements best describes attenuation?", DC_C.noise, 0],
      ["Which of the following statements best describes 'receiver'?", DC_C.roleB, 1],
      ["Which of the following statements best describes an analog signal?", DC_C.sig, 0],
      ["Which of the following statements best describes 'channel'?", DC_C.roleA, 3],
      ["Which of the following statements best describes a nonperiodic signal?", DC_C.sig, 3],
      ["Which of the following statements best describes 'transmitter'?", DC_C.roleA, 2],
      ["Which of the following statements best describes 5G?",
        ["This generation introduced SMS and basic internet connectivity for mobile phones.",
         "This generation enabled the use of touchscreen smartphones and app-based ecosystems.",
         "This generation uses LTE-Advanced technology to support high-definition video streaming and faster browsing.",
         "This generation rolls out faster data transfer speeds up to 10 times faster than 4G."], 3],
      ["Which of the following statements best describes a digital signal?", DC_C.sig, 1],
      ["Which of the following statements best describes 'source decoder'?", DC_C.roleB, 2],
      ["Which of the following statements best describes quantizing?", DC_C.conv, 1],
      ["Which of the following statements best describes 'Information Theory'?", DC_C.dcDef, 1],
      ["Which of the following components is NOT included in data communication?",
        ["Source", "Channel", "Transistor", "Sink"], 2],
      ["Which of the following statements best describes sampling?", DC_C.conv, 0]
    ]
  },

  midterm: {
    title: "Midterm Examination",
    note: "Interfaces, CSMA/CD, transmission modes, media, and propagation",
    items: [
      ["It is a way of sending multiple signals or streams of information over a communications link at the same time in the form of a single, complex signal.",
        ["Modulation", "Mode Propagation", "Media Sharing", "Multiplexing"], 3],
      ["It is currently found on Apple laptops and provides a 10-Gbps connection to peripheral devices.", DC_C.iface, 2],
      ["In CSMA/CD, it means that there are many computers attempting to transmit and compete for the opportunity to send data.", DC_C.csma, 1],
      ["It is a digital interface that uses a standardized connector for all serial and parallel type devices that provides a digital interface and known for being hot pluggable.", DC_C.iface, 0],
      ["This data transmission is used when data is transmitted as individual characters.", DC_C.txType, 0],
      ["It refers to the susceptibility of the media to external electrical noise that can cause distortion of data signal.", DC_C.media, 2],
      ["In this media access method, the active hub is an essential requirement that can control the access to the network.",
        ["Token Passing", "CSMA/CD", "Demand Priority", "CSMA/CA"], 2],
      ["This data transmission is used to transmit large blocks of data at a time.", DC_C.txType, 1],
      ["This dataflow transmission can only flow in one direction.",
        ["Simplex", "Half-duplex", "Full-duplex", "Suplex"], 0],
      ["It refers to the leakage of signal from the medium due to undesirable electrical characteristics of the medium.", DC_C.media, 1],
      ["It refers to the data carrying capacity of a channel or medium.", DC_C.media, 0],
      ["In CSMA/CD, it means that when a collision is detected, the stations will stop transmitting and wait a random length of time before retransmitting the data.", DC_C.csma, 2],
      ["It is a type of interconnection between peripheral devices and a microcomputer that is capable of supporting transfer speeds of up to 3.2 Gbps.", DC_C.iface, 1],
      ["This type of antenna uses a form of electromagnetic radiation transmission to broadcast signals between two or more locations.",
        ["Log Periodic", "Wire", "Travelling Wave", "Microwave"], 3],
      ["In CSMA/CD, it means that each station on the LAN continually listens to the cable for the presence of a signal prior to transmitting.", DC_C.csma, 0],
      ["Which of the following statements best describes unguided media?", DC_C.guided, 1],
      ["Which of the following statements best describes latency?", DC_C.measure, 0],
      ["Which of the following best describes the Universal Serial Bus interface?", DC_C.ifDef, 2],
      ["What does carrier sense mean?", DC_C.csmaDef, 0],
      ["Which of the following statements best describes guided media?", DC_C.guided, 0],
      ["Which of the following statements is TRUE about asynchronous transmission?", DC_C.serial, 2],
      ["Which of the following statements is TRUE about parallel data transmission?", DC_C.serial, 1],
      ["Which of the following statements best describes ground wave?", DC_C.wave, 0],
      ["Which of the following statements best describes sky wave?", DC_C.wave, 1],
      ["Which of the following statements best describes time-division multiplexing?", DC_C.mux, 1],
      ["Which of the following best describes a functional component?", DC_C.comp, 2],
      ["What does multiple access mean?", DC_C.csmaDef, 1],
      ["Which of the following statements best describes serial data transmission?", DC_C.serial, 0],
      ["Which of the following best describes an electrical component?", DC_C.comp, 0],
      ["Which of the following best describes a lightning interface?", DC_C.ifDef, 0],
      ["Which of the following best describes the Fiber Channel Interface?", DC_C.ifDef, 3],
      ["What does collision avoidance mean?",
        [DC_C.csmaDef[0], DC_C.csmaDef[1], DC_C.csmaDef[2],
         "The switch tries to prevent collision by having the intention of each computer to transmit signal before transmission."], 3],
      ["Which of the following statements best describes throughput?", DC_C.measure, 3],
      ["Which of the following statements best describes space wave?", DC_C.wave, 2],
      ["Which of the following statements best describes a spread spectrum?", DC_C.mux, 2]
    ]
  },

  prefinal: {
    title: "Pre-final Examination",
    note: "Switching, TCP/IP protocols, DHCP, NAT, and ICMP",
    items: [
      ["It is the most popular protocol that handles IP assignment.", DC_C.proto, 3],
      ["It is a no-frills transport protocol that does not establish connections and does not attempt to keep data packets in sequence.", DC_C.proto, 1],
      ["It is a cross between a circuit-switched network and a datagram network.",
        ["Datagram Networks", "Switch Networks", "Virtual-Circuit Networks", "Physical-Circuit Networks"], 2],
      ["It is the length of an IPv4 address.", ["8 bits", "32 bits", "64 bits", "128 bits"], 1],
      ["This protocol lets a router represent an entire local area network to the Internet as a single IP address.", DC_C.netSvc, 1],
      ["This protocol takes an IP address in an IP datagram and translates it into the appropriate medium access control layer address for delivery on a local area network.", DC_C.proto, 2],
      ["This type of switching uses Time-Division Multiplexing inside a switch.", DC_C.switchT, 1],
      ["In this type of switching, the paths in the circuit are separated from one another spatially.", DC_C.switchT, 0],
      ["It is another term for packets in switched networks.", ["Message", "Datagram", "Information", "Bit"], 1],
      ["It provides a connectionless data transfer service over heterogeneous networks by passing through and routing datagrams.",
        ["Transmission Control Protocol", "User Datagram Protocol", "Address Resolution Protocol", "Internet Protocol"], 3],
      ["This protocol performs error reporting for the Internet Protocol and is commonly used by routers.", DC_C.proto, 0],
      ["It is a list of destination addresses in datagram networks.",
        ["Routing Table", "Delay Table", "IP Table", "MAC Address"], 0],
      ["It is a data network connection that makes use of the public telecommunications infrastructure but maintains privacy using a tunneling protocol and security procedures.", DC_C.netSvc, 0],
      ["In datagram networks, it is where the destination addresses and the corresponding forwarding output ports are recorded.",
        ["MAC Address Table", "RIP Table", "Routing Table", "IP Table"], 2],
      ["This protocol's primary function is to turn an unreliable network into a reliable network that is free from lost and duplicate packets.",
        ["Transmission Control Protocol", "User Datagram Protocol", "Address Resolution Protocol", "Internet Protocol"], 0],
      ["How does TCP establish a priority?",
        ["As the packets of bytes arrive at the destination site, the receiving TCP software checks these sequence numbers for continuity.",
         "TCP can set a value in a field (the Urgent Pointer) that indicates that all or a portion of the enclosed data.",
         "The TCP software can also dissolve a connection after all the data has been sent and received.",
         "The TCP header includes a field called the Window value, that allows the receiver to tell the sender to slow down."], 1],
      ["Which of the following statements is TRUE about virtual-circuit networks?",
        ["Each packet is treated independently of all others.",
         "It is a cross between a circuit-switched network and a datagram network.",
         "It is the command set that allows an organization to create secure connections using public resources such as the Internet.",
         "A switched network consists of a series of interlinked nodes, called switches."], 1],
      ["How does TCP release a connection?", DC_C.tcpHow, 1],
      ["Which of the following statements is TRUE about the space-division switch?", DC_C.swA, 0],
      ["In structure of packet switches, which of the following statements is TRUE about input ports?", DC_C.pkt, 0],
      ["How does TCP implement flow control?", DC_C.tcpHow, 2],
      ["Which of the following statements is TRUE about the time-division switch?", DC_C.swA, 1],
      ["Which of the following statements best describes Transmission Control Protocol?",
        ["Its primary function is to turn an unreliable network into a reliable network that is free from lost and duplicate packets.",
         "It performs error reporting for the Internet Protocol and is commonly used by routers.",
         "It provides a connectionless data transfer service over heterogeneous networks by passing and routing IP datagrams.",
         "It is a no-frills transport protocol that does not establish connections."], 0],
      ["Which of the following statements is NOT TRUE about the Dynamic Host Configuration Protocol?",
        ["Two (2) basic methods are used to assign an IP address to a workstation: static assignment and dynamic assignment.",
         "The DHCP server selects an IP address from an available pool of addresses and assigns it to the workstation.",
         "DHCP clients may negotiate for a renewal of the assignment if the workstation is still accessing the Internet when the temporary assignment is nearing expiration.",
         "The only IP address that anyone sees outside of the corporate network is the one global IP address."], 3],
      ["In structure of packet switches, which of the following is true about routing processors?", DC_C.pkt, 2],
      ["Which of the following statements best describes Dynamic Host Configuration Protocol?", DC_C.dhcp, 1],
      ["Which of the following statements best describes the Internet Control Message Protocol?",
        ["Its primary function is to turn an unreliable network into a reliable network that is free from lost and duplicate packets.",
         "It performs error reporting for the Internet Protocol and is commonly used by routers.",
         "It provides a connectionless data transfer service over heterogeneous networks by passing through and routing IP datagrams.",
         "It is a no-frills transport protocol that does not establish connections."], 1],
      ["In structure of packet switches, which of the following is TRUE about switching fabrics?", DC_C.pkt, 3],
      ["In structure of packet switches, which of the following is true about output ports?",
        [DC_C.pkt[0],
         "The physical-layer functions are applied to the frame to create the signal to be sent on the line.",
         DC_C.pkt[2], DC_C.pkt[3]], 1],
      ["Which of the following is TRUE about datagram networks?",
        ["Each packet is treated independently of all others.",
         "It is a cross between a circuit-switched network and a datagram network.",
         "It is the command set that allows an organization to create secure connections using public resources such as the Internet.",
         "A switched network consists of a series of interlinked nodes, called switches."], 0],
      ["Which of the following statements best describes Internet Protocol?",
        ["Its primary function is to turn an unreliable network into a reliable network that is free from lost and duplicate packets.",
         "It performs error reporting for the Internet Protocol and is commonly used by routers.",
         "It provides a connectionless data transfer service over heterogeneous networks by passing and routing IP datagrams.",
         "It is a no-frills transport protocol that does not establish connections."], 2],
      ["Which of the following statements best describes the User Datagram Protocol?",
        ["Its primary function is to turn an unreliable network into a reliable network that is free from lost and duplicate packets.",
         "It performs error reporting for the Internet Protocol and is commonly used by routers.",
         "It provides a connectionless data transfer service over heterogeneous networks by passing and routing IP datagrams.",
         "It is a no-frills transport protocol that does not establish connections and does not attempt to keep data packets in sequence."], 3],
      ["Which of the following statements best describes the Address Resolution Protocol?", DC_C.dhcp, 0],
      ["Which of the following statements is NOT TRUE about Network Address Translation?",
        ["When a user workstation on a company local area network sends a packet out to the Internet, NAT replaces the IP address of the user workstation with a corporate global IP address.",
         "All packets that leave the corporate network contain this global IP address.",
         "The IP address assignment is temporary, with the default time limit being one hour.",
         "The only IP address that anyone sees outside of the corporate network is the one global IP address."], 2],
      ["Which of the following statements is NOT TRUE about Internet Control Message Protocol?",
        ["A type is simply a number from 0 to n that uniquely identifies the kind of ICMP message, such as invalid port number or invalid IP address.",
         "All ICMP messages contain only two fields.",
         "A code is a value that provides further information about the message type.",
         "The first eight bytes of the IP datagram caused the ICMP message to be generated."], 1]
    ]
  }
};

/* ============================================================
   SUBJECTS
   To add another subject later, create its exams object with the
   same shape as EXAMS above, then add another entry here:
   { id: "it1815", name: "Subject name", term: "1st Term, SY 2026-2027", exams: YOUR_EXAMS }
   It will appear in the sidebar automatically.
   ============================================================ */

const SUBJECTS = [
  {
    id: "it1814",
    name: "Application Development and Emerging Technologies",
    term: "1st Term, SY 2026-2027",
    exams: EXAMS
  },
  {
    id: "it1811",
    name: "Event-Driven Programming",
    term: "1st Term, SY 2026-2027",
    exams: EDP_EXAMS
  },
  {
    id: "it2006",
    name: "Data and Digital Communications",
    term: "1st Term, SY 2026-2027",
    exams: DC_EXAMS
  }
];

/* ============================================================
   Icons (Lucide-style inline SVG)
   ============================================================ */

const ICONS = {
  "panel-left": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  "menu": '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
  "settings": '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "skip-forward": '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  "layout-grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  "flag": '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  "list": '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  "home": '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'
};

function icon(name, size) {
  size = size || 18;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}

function hydrateIcons(root) {
  (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
    el.innerHTML = icon(el.dataset.icon, parseInt(el.dataset.size, 10) || 18);
  });
}

/* ============================================================
   App state
   ============================================================ */

const $ = (id) => document.getElementById(id);
const LETTERS = ["A", "B", "C", "D"];

const views = { welcome: $("welcome"), home: $("home"), quiz: $("quiz"), result: $("result") };

let subject = SUBJECTS[0];
let currentKey = null;
let currentLabel = "";
let questions = [];
let picks = [];
let skipped = [];
let index = 0;
let instant = true;
let quizActive = false;
let atWelcome = true;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- Theme ---------- */

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem("quiz-theme", theme); } catch (e) {}
  $("themeToggle").checked = theme === "dark";
}

$("themeToggle").onchange = (e) => applyTheme(e.target.checked ? "dark" : "light");

/* ---------- Sidebar ---------- */

const mobileMQ = window.matchMedia("(max-width: 900px)");
let sidebarOpen = true; /* desktop preference, remembered */

try { sidebarOpen = localStorage.getItem("quiz-sidebar") !== "closed"; } catch (e) {}

function sidebarIsOpen() {
  return mobileMQ.matches ? document.body.classList.contains("drawer-open") : sidebarOpen;
}

function updateSidebarA11y() {
  const open = sidebarIsOpen();
  const btn = $("sidebarBtn");
  btn.setAttribute("aria-expanded", String(open));
  btn.setAttribute("aria-label", open ? "Close sidebar" : "Open sidebar");
  btn.title = open ? "Close sidebar" : "Open sidebar";
}

function toggleSidebar() {
  if (mobileMQ.matches) {
    document.body.classList.toggle("drawer-open");
  } else {
    sidebarOpen = !sidebarOpen;
    document.body.classList.toggle("sidebar-closed", !sidebarOpen);
    try { localStorage.setItem("quiz-sidebar", sidebarOpen ? "open" : "closed"); } catch (e) {}
  }
  updateSidebarA11y();
}

function closeDrawer() {
  document.body.classList.remove("drawer-open");
  updateSidebarA11y();
}

$("sidebarBtn").onclick = toggleSidebar;
$("scrim").onclick = closeDrawer;
mobileMQ.addEventListener("change", () => { closeDrawer(); });

function openSubject(s) {
  quizActive = false;
  atWelcome = false;
  subject = s;
  renderSidebar();
  renderHome();
  showView("home");
}

function renderSidebar() {
  const nav = $("subjectNav");
  nav.innerHTML = "";
  SUBJECTS.forEach((s) => {
    const b = document.createElement("button");
    const active = !atWelcome && s.id === subject.id;
    b.className = "subject" + (active ? " active" : "");
    b.textContent = s.name;
    if (active) b.setAttribute("aria-current", "page");
    b.onclick = () => {
      if (quizActive && !confirm("Leave this quiz? Your progress will be lost.")) return;
      if (mobileMQ.matches) closeDrawer();
      openSubject(s);
    };
    nav.appendChild(b);
  });
}

/* ---------- Settings popover ---------- */

function settingsIsOpen() { return $("settingsPanel").classList.contains("open"); }

function setSettings(open) {
  $("settingsPanel").classList.toggle("open", open);
  $("settingsPanel").setAttribute("aria-hidden", String(!open));
  $("settingsBtn").setAttribute("aria-expanded", String(open));
}

$("settingsBtn").onclick = () => setSettings(!settingsIsOpen());

document.addEventListener("click", (e) => {
  if (settingsIsOpen() && !$("settingsWrap").contains(e.target)) setSettings(false);
});

/* ---------- Views ---------- */

function setCrumbs(text) {
  $("crumbs").textContent = text || "";
}

function showView(name) {
  Object.keys(views).forEach((k) => views[k].classList.toggle("hidden", k !== name));
  if (name === "home" || name === "welcome") setCrumbs("");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Welcome ---------- */

const LAST_KEY = "quiz-last";

function saveLast(subjectId, key) {
  try { localStorage.setItem(LAST_KEY, JSON.stringify({ subject: subjectId, key: key })); } catch (e) {}
}

function loadLast() {
  try {
    const l = JSON.parse(localStorage.getItem(LAST_KEY));
    const s = l && SUBJECTS.find((x) => x.id === l.subject);
    if (s && (l.key === "all" || s.exams[l.key])) return { s: s, key: l.key };
  } catch (e) {}
  return null;
}

function renderWelcome() {
  const list = $("subjectList");
  list.innerHTML = "";
  SUBJECTS.forEach((s) => {
    list.appendChild(examCard(s.name, totalItems(s.exams), getBest(s.id, "all"), () => openSubject(s)));
  });

  const last = loadLast();
  $("lastQuiz").classList.toggle("hidden", !last);
  if (last) {
    const label = last.key === "all" ? "All exams" : last.s.exams[last.key].title;
    $("lastText").textContent = "Last quiz: " + last.s.name + " · " + label;
    $("lastBtn").onclick = () => { openSubject(last.s); startQuiz(last.key); };
  }
}

function goWelcome() {
  if (quizActive && !confirm("Leave this quiz? Your progress will be lost.")) return;
  if (mobileMQ.matches) closeDrawer();
  quizActive = false;
  atWelcome = true;
  renderSidebar();
  renderWelcome();
  showView("welcome");
}

$("brand").onclick = goWelcome;
$("brand").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goWelcome(); }
});

/* ---------- Home ---------- */

function totalItems(exams) {
  return Object.values(exams).reduce((n, e) => n + e.items.length, 0);
}

/* ============================================================
   DepthCarousel
   Vanilla JS port of the React Bits <DepthCarousel /> (needs GSAP,
   falls back to a small rAF tween if GSAP fails to load).
   ============================================================ */

const dcClamp = (v, min, max) => Math.min(Math.max(v, min), max);

class DepthCarousel {
  constructor(root, items, options) {
    this.root = root;
    this.items = items;
    this.n = items.length;
    this.cfg = Object.assign({
      cardWidth: 300, cardHeight: 230, radius: 18,
      depth: 200, spread: 80, tilt: 20, tiltDirection: "right",
      perspective: 1400, visibleCards: 3, falloff: 0.16, blur: 4,
      duration: 700, ease: "power3.out", loop: true,
      showControls: true, showIndicators: true,
      label: "Carousel", renderCard: null, onChange: null, onSelect: null
    }, options || {});

    this.pos = 0;          /* animated position (float) */
    this.focus = 0;        /* focused card (int) */
    this.scale = 1;
    this.tween = null;
    this.raf = 0;
    this.drag = null;
    this.lastDragEnd = 0;
    this.wheelTimer = 0;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.cards = [];
    this.tints = [];
    this.dots = [];

    this.build();
    this.bind();
    this.layout(0);
    this.updateActive();
    if (this.cfg.onChange && this.n) this.cfg.onChange(0, this.items[0]);
  }

  build() {
    const cfg = this.cfg, root = this.root;
    root.innerHTML = "";
    root.classList.add("depth-carousel");
    root.style.setProperty("--dc-perspective", cfg.perspective + "px");
    root.tabIndex = 0;
    root.setAttribute("role", "group");
    root.setAttribute("aria-roledescription", "carousel");
    root.setAttribute("aria-label", cfg.label);

    const stage = document.createElement("div");
    stage.className = "depth-carousel__stage";
    this.items.forEach((item, i) => {
      const card = document.createElement("div");
      card.className = "depth-carousel__card" + (item.featured ? " is-featured" : "");
      card.style.width = cfg.cardWidth + "px";
      card.style.height = cfg.cardHeight + "px";
      card.style.borderRadius = cfg.radius + "px";
      card.setAttribute("aria-roledescription", "slide");
      card.setAttribute("aria-label", (i + 1) + " of " + this.n);
      if (cfg.renderCard) cfg.renderCard(card, item, i);
      const tint = document.createElement("span");
      tint.className = "depth-carousel__tint";
      card.appendChild(tint);
      card.addEventListener("click", () => this.onCardClick(i));
      stage.appendChild(card);
      this.cards.push(card);
      this.tints.push(tint);
    });
    root.appendChild(stage);

    if (cfg.showControls && this.n > 1) {
      const mk = (dir) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "depth-carousel__arrow depth-carousel__arrow--" + (dir < 0 ? "prev" : "next");
        b.setAttribute("aria-label", dir < 0 ? "Previous exam" : "Next exam");
        b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="' +
          (dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7") +
          '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        b.addEventListener("click", () => this.step(dir));
        return b;
      };
      root.appendChild(mk(-1));
      root.appendChild(mk(1));
    }

    if (cfg.showIndicators && this.n > 1) {
      const wrap = document.createElement("div");
      wrap.className = "depth-carousel__dots";
      wrap.setAttribute("role", "tablist");
      wrap.setAttribute("aria-label", "Exams");
      this.items.forEach((item, i) => {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "depth-carousel__dot";
        d.setAttribute("role", "tab");
        d.setAttribute("aria-label", "Go to " + (item.title || "slide " + (i + 1)));
        d.addEventListener("click", () => this.setFocus(i, true));
        wrap.appendChild(d);
        this.dots.push(d);
      });
      root.appendChild(wrap);
    }
  }

  bind() {
    const root = this.root;
    this.onDown = (e) => this.pointerDown(e);
    this.onMove = (e) => this.pointerMove(e);
    this.onUp = () => this.pointerEnd();
    this.onKey = (e) => this.keyDown(e);
    this.onWheel = (e) => this.wheel(e);

    root.addEventListener("pointerdown", this.onDown);
    root.addEventListener("pointermove", this.onMove);
    root.addEventListener("pointerup", this.onUp);
    root.addEventListener("pointercancel", this.onUp);
    root.addEventListener("keydown", this.onKey);
    root.addEventListener("wheel", this.onWheel, { passive: false });

    this.ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      if (!w) return;
      const needed = this.cfg.cardWidth + Math.abs(this.cfg.spread) * 2 + 120;
      this.scale = dcClamp(w / needed, 0.4, 1);
      this.layout(this.pos);
    });
    this.ro.observe(root);
  }

  layout(pos) {
    const cfg = this.cfg, n = this.n;
    if (!n) return;
    const dir = cfg.tiltDirection === "left" ? -1 : 1;

    for (let i = 0; i < n; i++) {
      const el = this.cards[i];
      let d = i - pos;
      if (cfg.loop && n > 1) {
        d = ((d % n) + n) % n;
        if (d > n / 2) d -= n;
      }
      const back = Math.max(0, d);
      const shown = Math.abs(d) <= cfg.visibleCards + 0.5;

      const tz = -cfg.depth * d;
      const tx = dir * cfg.spread * d;
      const ry = dir * cfg.tilt * dcClamp(d, 0, 1);

      let opacity = d < 0 ? Math.max(0, 1 + d) : 1;
      if (!shown) opacity = 0;

      const brightness = Math.max(0.2, 1 - back * cfg.falloff);
      const blurPx = cfg.blur > 0 ? Math.min(cfg.blur, (back / Math.max(1, cfg.visibleCards)) * cfg.blur) : 0;

      el.style.transform = "translate(-50%, -50%) scale(" + this.scale + ") translateX(" + tx.toFixed(2) +
        "px) translateZ(" + tz.toFixed(2) + "px) rotateY(" + ry.toFixed(3) + "deg)";
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = "brightness(" + brightness.toFixed(3) + ") blur(" + blurPx.toFixed(2) + "px)";
      el.style.zIndex = String(Math.round(2000 - d * 20));
      el.style.pointerEvents = shown && opacity > 0.05 ? "auto" : "none";
      this.tints[i].style.opacity = dcClamp(back * cfg.falloff * 1.25, 0, 0.86).toFixed(3);
    }
  }

  killTween() {
    if (this.tween) { this.tween.kill(); this.tween = null; }
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
  }

  tweenTo(target, animate) {
    this.killTween();
    const cfg = this.cfg, n = this.n;
    const dur = animate && !this.reduced ? cfg.duration : 0;
    const from = this.pos;
    const done = () => {
      if (cfg.loop && n > 0) this.pos = ((this.pos % n) + n) % n;
      this.layout(this.pos);
    };

    if (window.gsap) {
      const proxy = { p: from };
      this.tween = window.gsap.to(proxy, {
        p: target, duration: dur / 1000, ease: cfg.ease,
        onUpdate: () => { this.pos = proxy.p; this.layout(proxy.p); },
        onComplete: done
      });
    } else {
      const t0 = performance.now();
      const tick = (now) => {
        const k = dur ? Math.min(1, (now - t0) / dur) : 1;
        this.pos = from + (target - from) * (1 - Math.pow(1 - k, 3));
        this.layout(this.pos);
        if (k < 1) this.raf = requestAnimationFrame(tick);
        else { this.raf = 0; done(); }
      };
      this.raf = requestAnimationFrame(tick);
    }
  }

  setFocus(raw, animate) {
    const cfg = this.cfg, n = this.n;
    if (!n) return;
    const idx = cfg.loop ? ((raw % n) + n) % n : dcClamp(raw, 0, n - 1);
    let delta = idx - this.pos;
    if (cfg.loop && n > 1) {
      delta = ((delta % n) + n) % n;
      if (delta > n / 2) delta -= n;
    }
    this.tweenTo(this.pos + delta, animate !== false);
    if (idx !== this.focus) {
      this.focus = idx;
      this.updateActive();
      if (cfg.onChange) cfg.onChange(idx, this.items[idx]);
    }
  }

  step(dir) { this.setFocus(this.focus + dir, true); }

  updateActive() {
    this.cards.forEach((c, i) => c.setAttribute("aria-hidden", String(i !== this.focus)));
    this.dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === this.focus);
      d.setAttribute("aria-selected", String(i === this.focus));
    });
  }

  onCardClick(i) {
    if (performance.now() - this.lastDragEnd < 250) return;
    if (i === this.focus) { if (this.cfg.onSelect) this.cfg.onSelect(i, this.items[i]); }
    else this.setFocus(i, true);
  }

  stepPx() { return Math.max(this.cfg.cardWidth * 0.55 * this.scale, 40); }

  pointerDown(e) {
    if (this.n < 2) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target.closest("button")) return;
    this.drag = {
      x: e.clientX, startPos: this.pos, lastX: e.clientX,
      lastT: performance.now(), v: 0, moved: false, id: e.pointerId
    };
  }

  pointerMove(e) {
    const drag = this.drag;
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 4) {
      drag.moved = true;
      this.killTween();
      drag.startPos = this.pos;
      drag.x = e.clientX;
      try { this.root.setPointerCapture(drag.id); } catch (err) {}
      return;
    }
    if (!drag.moved) return;
    const now = performance.now();
    const dt = Math.max(now - drag.lastT, 1);
    drag.v = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastT = now;
    this.pos = drag.startPos - (e.clientX - drag.x) / this.stepPx();
    this.layout(this.pos);
  }

  pointerEnd() {
    const drag = this.drag;
    if (!drag) return;
    this.drag = null;
    if (!drag.moved) return;
    this.lastDragEnd = performance.now();
    const projected = this.pos - (drag.v * 180) / this.stepPx();
    this.setFocus(Math.round(projected), true);
  }

  keyDown(e) {
    if (e.target !== this.root) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); this.step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); this.step(1); }
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (this.cfg.onSelect) this.cfg.onSelect(this.focus, this.items[this.focus]);
    }
  }

  /* Only horizontal scrolling (trackpad / shift+wheel) turns the carousel,
     so vertical page scrolling is never hijacked. */
  wheel(e) {
    if (this.n < 2) return;
    const raw = e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY) ? e.deltaY : e.deltaX;
    if (Math.abs(raw) <= Math.abs(e.deltaY) && !e.shiftKey) return;
    e.preventDefault();
    this.killTween();
    const delta = e.deltaMode === 1 ? raw * 24 : raw;
    this.pos += dcClamp(delta / (this.cfg.cardWidth * 0.9), -0.6, 0.6);
    this.layout(this.pos);
    clearTimeout(this.wheelTimer);
    this.wheelTimer = setTimeout(() => this.setFocus(Math.round(this.pos), true), 130);
  }

  destroy() {
    this.killTween();
    clearTimeout(this.wheelTimer);
    this.ro.disconnect();
    const r = this.root;
    r.removeEventListener("pointerdown", this.onDown);
    r.removeEventListener("pointermove", this.onMove);
    r.removeEventListener("pointerup", this.onUp);
    r.removeEventListener("pointercancel", this.onUp);
    r.removeEventListener("keydown", this.onKey);
    r.removeEventListener("wheel", this.onWheel);
    r.innerHTML = "";
    r.classList.remove("depth-carousel");
    r.removeAttribute("tabindex");
  }
}

let examCarousel = null;

function examSlide(card, item) {
  if (item.featured) {
    const eyebrow = document.createElement("span");
    eyebrow.className = "exam-eyebrow";
    eyebrow.textContent = "Everything";
    card.appendChild(eyebrow);
  }
  const t = document.createElement("strong");
  t.textContent = item.title;
  const c = document.createElement("span");
  c.className = "exam-count";
  c.textContent = item.count + " questions";
  const b = document.createElement("span");
  b.className = "exam-best";
  b.textContent = item.best ? "Best score: " + item.best.score + "/" + item.best.total : "Not attempted";
  const bar = document.createElement("span");
  bar.className = "exam-bar";
  bar.setAttribute("aria-hidden", "true");
  const fill = document.createElement("i");
  fill.style.width = item.best ? Math.round((item.best.score / item.best.total) * 100) + "%" : "0%";
  bar.appendChild(fill);
  card.append(t, c, b, bar);
}

function renderHome() {
  $("subjectTitle").textContent = subject.name;

  if (examCarousel) { examCarousel.destroy(); examCarousel = null; }

  const entries = Object.keys(subject.exams).map((key) => {
    const ex = subject.exams[key];
    return { key: key, title: ex.title, count: ex.items.length, best: getBest(subject.id, key) };
  });
  entries.push({
    key: "all", title: "All exams combined", featured: true,
    count: totalItems(subject.exams), best: getBest(subject.id, "all")
  });

  examCarousel = new DepthCarousel($("examList"), entries, {
    label: subject.name + " exams",
    renderCard: examSlide,
    onChange: (i, item) => { $("examStartLabel").textContent = "Start " + item.title; },
    onSelect: (i, item) => startQuiz(item.key)
  });
  $("examStartBtn").onclick = () => startQuiz(entries[examCarousel.focus].key);
}

/* ---------- Best scores (saved in the browser) ---------- */

const BEST_KEY = "quiz-best";

function loadBest() {
  try { return JSON.parse(localStorage.getItem(BEST_KEY)) || {}; } catch (e) { return {}; }
}

function getBest(subjectId, examKey) {
  const all = loadBest();
  return (all[subjectId] && all[subjectId][examKey]) || null;
}

function saveBest(subjectId, examKey, score, total) {
  const all = loadBest();
  all[subjectId] = all[subjectId] || {};
  const prev = all[subjectId][examKey];
  if (!prev || score / total > prev.score / prev.total) {
    all[subjectId][examKey] = { score: score, total: total };
    try { localStorage.setItem(BEST_KEY, JSON.stringify(all)); } catch (e) {}
  }
}

function examCard(title, count, best, onClick) {
  const b = document.createElement("button");
  b.className = "exam-card";
  b.innerHTML = '<strong></strong><span class="exam-count"></span><span class="exam-best"></span>' +
    '<span class="exam-bar" aria-hidden="true"><i></i></span>';
  b.querySelector("strong").textContent = title;
  b.querySelector(".exam-count").textContent = count + " questions";
  b.querySelector(".exam-best").textContent = best ? "Best score: " + best.score + "/" + best.total : "Not attempted";
  b.querySelector(".exam-bar i").style.width = best ? Math.round((best.score / best.total) * 100) + "%" : "0%";
  b.onclick = onClick;
  return b;
}

/* ---------- Quiz flow ---------- */

function startQuiz(key) {
  currentKey = key;
  const exams = subject.exams;
  let items = key === "all"
    ? Object.values(exams).flatMap((e) => e.items)
    : exams[key].items;
  items = items.map((it) => ({ q: it[0], c: it[1], a: it[2] }));
  questions = $("shuffleToggle").checked ? shuffle(items) : items;
  instant = $("instantToggle").checked;
  picks = questions.map(() => null);
  skipped = questions.map(() => false);
  index = 0;
  quizActive = true;
  saveLast(subject.id, key);
  currentLabel = key === "all" ? "All exams" : exams[key].title;
  $("examName").textContent = currentLabel;
  setCrumbs(currentLabel);
  showView("quiz");
  renderQuestion();
}

function answeredCount() {
  return picks.filter((p) => p !== null).length;
}

function renderQuestion() {
  const item = questions[index];
  const picked = picks[index];
  const total = questions.length;

  $("counter").textContent = "Question " + (index + 1) + " of " + total;
  $("questionText").textContent = (index + 1) + ". " + item.q;

  const box = $("choices");
  box.innerHTML = "";
  item.c.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.innerHTML = '<span class="letter">' + LETTERS[i] + '</span><span class="label"></span><span class="mark"></span>';
    btn.querySelector(".label").textContent = text;

    if (picked !== null) {
      btn.disabled = true;
      if (instant) {
        if (i === item.a) {
          btn.classList.add("correct");
          btn.querySelector(".mark").innerHTML = icon("check", 18);
        } else if (i === picked) {
          btn.classList.add("wrong");
          btn.querySelector(".mark").innerHTML = icon("x", 18);
        }
      } else if (i === picked) {
        btn.classList.add("selected");
      }
    } else {
      btn.onclick = () => selectAnswer(i);
    }
    box.appendChild(btn);
  });

  renderFeedback();

  const last = index === total - 1;
  $("nextLabel").textContent = last ? "Finish" : "Next";
  $("nextBtn").disabled = picked === null;
  $("prevBtn").disabled = index === 0;
  $("skipBtn").disabled = picked !== null;
  updateProgress();
  renderNav();
}

function renderFeedback() {
  const fb = $("feedback");
  const item = questions[index];
  const picked = picks[index];

  if (picked !== null && instant) {
    const ok = picked === item.a;
    fb.className = "feedback " + (ok ? "good" : "bad");
    fb.innerHTML = icon(ok ? "check" : "x", 18) + "<span></span>";
    fb.querySelector("span").textContent = ok
      ? "Correct!"
      : "Incorrect. The correct answer is " + LETTERS[item.a] + ". " + item.c[item.a];
  } else if (picked === null && skipped[index]) {
    fb.className = "feedback info";
    fb.innerHTML = icon("info", 18) + "<span>You skipped this one. You can answer it anytime from the question map.</span>";
  } else {
    fb.className = "feedback hidden";
    fb.innerHTML = "";
  }
}

function updateProgress() {
  const total = questions.length;
  const done = answeredCount();
  $("barFill").style.width = (done / total) * 100 + "%";
  $("navStats").textContent = done + " / " + total + " answered";
}

function renderNav() {
  const grid = $("navGrid");
  grid.innerHTML = "";
  questions.forEach((q, i) => {
    const b = document.createElement("button");
    b.className = "nav-btn";
    b.textContent = i + 1;
    b.title = "Go to question " + (i + 1);
    b.setAttribute("aria-label", "Go to question " + (i + 1));
    const p = picks[i];
    if (p !== null) {
      b.classList.add("done");
      if (instant) b.classList.add(p === q.a ? "correct" : "wrong");
    } else if (skipped[i]) {
      b.classList.add("skipped");
    }
    if (i === index) { b.classList.add("current"); b.setAttribute("aria-current", "true"); }
    b.onclick = () => goTo(i);
    grid.appendChild(b);
  });
  const cur = grid.children[index];
  if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
}

function goTo(i) {
  index = i;
  renderQuestion();
}

function selectAnswer(i) {
  if (picks[index] !== null) return;
  picks[index] = i;
  skipped[index] = false;
  renderQuestion();
}

function skipQuestion() {
  if (picks[index] !== null) return;
  skipped[index] = true;
  const total = questions.length;
  for (let step = 1; step < total; step++) {
    const j = (index + step) % total;
    if (picks[j] === null) { goTo(j); return; }
  }
  renderQuestion();
  const fb = $("feedback");
  fb.className = "feedback info";
  fb.innerHTML = icon("info", 18) + "<span>This is the only unanswered question left. Answer it, or finish the quiz.</span>";
}

function nextQuestion() {
  if (picks[index] === null) return;
  if (index < questions.length - 1) goTo(index + 1);
  else finishQuiz();
}

function finishQuiz() {
  const left = questions.length - answeredCount();
  if (left > 0 && !confirm(left + " question" + (left > 1 ? "s are" : " is") + " unanswered. Finish anyway?")) return;
  showResult();
}

/* ---------- Result ---------- */

function showResult() {
  quizActive = false;
  const total = questions.length;
  let correct = 0, wrong = 0, blank = 0;
  const missed = [];

  questions.forEach((q, i) => {
    if (picks[i] === null) { blank++; missed.push(i); }
    else if (picks[i] === q.a) correct++;
    else { wrong++; missed.push(i); }
  });

  const pct = Math.round((correct / total) * 100);
  $("resultExam").textContent = currentLabel;
  $("scoreText").textContent = correct + " / " + total;
  $("scoreMsg").textContent = pct + "% · " +
    (pct >= 90 ? "Excellent work!" : pct >= 75 ? "Great job!" : pct >= 60 ? "Good, keep reviewing." : "Keep studying, you'll get there.");
  $("statCorrect").textContent = correct;
  $("statWrong").textContent = wrong;
  $("statSkipped").textContent = blank;
  setCrumbs("Result");
  if (answeredCount() > 0) saveBest(subject.id, currentKey, correct, total);

  $("reviewBtn").classList.toggle("hidden", missed.length === 0);
  const list = $("reviewList");
  list.classList.add("hidden");
  list.innerHTML = "";

  missed.forEach((i, n) => {
    const q = questions[i];
    const d = document.createElement("div");
    d.className = "review-item";

    const rq = document.createElement("div");
    rq.className = "rq";
    rq.textContent = (n + 1) + ". " + q.q;
    d.appendChild(rq);

    const youLine = document.createElement("div");
    if (picks[i] === null) {
      youLine.className = "rline skip";
      youLine.innerHTML = icon("info", 16) + "<span>Not answered</span>";
    } else {
      youLine.className = "rline you";
      youLine.innerHTML = icon("x", 16) + "<span></span>";
      youLine.querySelector("span").textContent = "Your answer: " + LETTERS[picks[i]] + ". " + q.c[picks[i]];
    }
    d.appendChild(youLine);

    const ans = document.createElement("div");
    ans.className = "rline ans";
    ans.innerHTML = icon("check", 16) + "<span></span>";
    ans.querySelector("span").textContent = "Correct answer: " + LETTERS[q.a] + ". " + q.c[q.a];
    d.appendChild(ans);

    list.appendChild(d);
  });

  showView("result");
}

/* ---------- Wiring ---------- */

$("nextBtn").onclick = nextQuestion;
$("prevBtn").onclick = () => { if (index > 0) goTo(index - 1); };
$("skipBtn").onclick = skipQuestion;
$("finishBtn").onclick = finishQuiz;
$("quitBtn").onclick = () => {
  if (confirm("Quit this quiz? Your progress will be lost.")) {
    quizActive = false;
    renderHome();
    showView("home");
  }
};
$("retryBtn").onclick = () => startQuiz(currentKey);
$("homeBtn").onclick = () => { renderHome(); showView("home"); };
$("reviewBtn").onclick = () => {
  const list = $("reviewList");
  list.classList.toggle("hidden");
  if (!list.classList.contains("hidden")) list.scrollIntoView({ behavior: "smooth", block: "start" });
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (settingsIsOpen()) { setSettings(false); $("settingsBtn").focus(); return; }
    if (document.body.classList.contains("drawer-open")) { closeDrawer(); $("sidebarBtn").focus(); return; }
  }
  if (settingsIsOpen()) return;
  if (views.quiz.classList.contains("hidden")) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.toUpperCase();
  const i = LETTERS.indexOf(key);
  if (i !== -1 && picks[index] === null) selectAnswer(i);
  else if (key === "S") skipQuestion();
  else if ((e.key === "Enter" || e.key === "ArrowRight") && picks[index] !== null) nextQuestion();
  else if (e.key === "ArrowLeft" && index > 0) goTo(index - 1);
});

/* ---------- Init ---------- */

hydrateIcons();
applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
document.body.classList.toggle("sidebar-closed", !sidebarOpen);
requestAnimationFrame(() => document.body.classList.add("sidebar-ready"));
updateSidebarA11y();
renderSidebar();
renderHome();
renderWelcome();
showView("welcome");
