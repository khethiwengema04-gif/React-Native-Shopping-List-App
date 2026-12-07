<img src="https://socialify.git.ci/khethiwengema04-gif/React-Native-Shopping-List-App/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="React-Native-Shopping-List-App" width="640" height="320" />


# React Native Shopping List App

## 1. Introduction

The React Native Shopping List App is a mobile application developed using React Native and Expo. The purpose of the application is to help users manage their shopping items in an organised and convenient way.

The application allows users to add shopping items, edit existing items, delete items, update quantities, and mark items as purchased. Redux Toolkit is used to manage the application's state and keep the shopping list information updated across the application.

The application was developed using TypeScript to make the code easier to maintain and to help identify errors during development.

## 2. Project Objectives

The main objectives of this project are to:

- Develop a functional shopping list mobile application.
- Allow users to add new shopping items.
- Allow users to edit existing shopping items.
- Allow users to delete unwanted items.
- Allow users to update the quantity of shopping items.
- Provide checkboxes to mark items as purchased.
- Use Redux Toolkit for state management.
- Develop a simple and user-friendly interface.
- Gain practical experience in React Native mobile application development.

## 3. Features and Functionality

### 3.1 Add Shopping Items

Users can add new items to their shopping list by entering the item name and quantity. The new item is added to the list and displayed on the application screen.

### 3.2 Edit Shopping Items

Users can edit existing shopping items when they need to change an item's name or quantity.

### 3.3 Delete Shopping Items

Users can remove items from their shopping list when they are no longer needed.

### 3.4 Mark Items as Purchased

The application provides checkboxes that allow users to mark shopping items as purchased. This helps users keep track of the items they have already bought.

### 3.5 Update Quantities

Users can specify and update the quantity of each shopping item according to their shopping requirements.

### 3.6 State Management

Redux Toolkit is used to manage the shopping list data. It helps the application update and maintain its state when items are added, edited, deleted, or marked as purchased.

## 4. Technologies and Dependencies Used

The following technologies and packages were used during development:

| Technology / Package | Purpose |
|---|---|
| React Native | Used to build the mobile application interface. |
| Expo | Provides the development environment and tools for building and running the application. |
| TypeScript | Used to write structured code and identify type-related errors. |
| React | Used to create reusable components and manage the user interface. |
| Redux Toolkit | Used to manage the application's shopping list state. |
| React Redux | Connects React components to the Redux store. |
| Expo Router | Used for navigation and organising application screens. |
| @expo/ui | Provides user interface components for the Expo application. |
| React Native  | Provides the foundation for building native mobile interfaces. |
| Node.js and npm | Used to manage the development environment and install project dependencies. |
| Visual Studio Code | Used as the code editor. |
| Expo Go | Used to run and test the application on a mobile device. |

## 5. Project Setup and Installation

The project was initiated using Expo, which provides the tools needed to create and develop React Native applications.

### Step 1: Create the project

The project was created using the Expo project creation command:

```bash
npx create-expo-app@latest react-native-shopping-list-app
```

### Step 2: Navigate into the project

After creating the project, the terminal was used to navigate into the project folder:

```bash
cd react-native-shopping-list-app
```

### Step 3: Install project dependencies

The following command was used to install the required packages:

```bash
npm install
```

### Step 4: Start the application

The application can be started using:

```bash
npx expo start
```

### Step 5: Run the application

After starting the development server, the QR code can be scanned using Expo Go on a compatible mobile device.

The application can also be opened using an Android emulator if one is configured.

## 6. State Management Using Redux Toolkit

Redux Toolkit is used to manage the shopping list application's state.

The Redux store acts as a central place where the application's shopping list data is managed.

The application uses Redux actions to perform different operations:

- Adding a new shopping item.
- Editing an existing shopping item.
- Deleting a shopping item.
- Updating an item's quantity.
- Changing an item's purchased status.

When an action is dispatched, the corresponding reducer updates the state. React components then display the updated information.

Using Redux Toolkit makes it easier to manage application data and keep the interface updated.

## 7. How the Application Works

### Step 1: Open the application

When the user opens the application, the shopping list screen is displayed.

### Step 2: Add an item

The user enters the shopping item's name and quantity and adds it to the shopping list.

### Step 3: View shopping items

The application displays the items added to the shopping list.

### Step 4: Edit an item

The user can select an existing item and update its information.

### Step 5: Mark an item as purchased

The user selects the checkbox next to an item to indicate that it has been purchased.

### Step 6: Delete an item

The user can remove an item from the shopping list when it is no longer required.

### Step 7: View updated information

Redux Toolkit manages the changes and ensures that the application displays the latest shopping list state.

## 8. Testing

The application should be tested to ensure that its main functionality works correctly.

| Test | Expected Result |
|---|---|
| Open application | Shopping list screen displays correctly. |
| Add an item | New item appears in the shopping list. |
| Edit an item | Item information is updated. |
| Delete an item | Selected item is removed from the list. |
| Update quantity | Item quantity changes correctly. |
| Mark as purchased | Checkbox reflects the purchased status. |
| Redux state updates | The application displays updated shopping list information. |
| Navigate through the app | Application screens open correctly. |

## 9. User Interface

The application was developed with a simple and user-friendly interface to make managing shopping items easier.

The design focuses on:
- Simple navigation.
- Clearly displayed shopping items.
- Easy-to-use buttons and checkboxes.
- A clean layout.
- Easy access to item management functionality.

## 10. Conclusion

The React Native Shopping List App was developed to provide users with a convenient way to organise and manage their shopping items.

The application demonstrates important mobile development concepts, including creating reusable components, managing application state using Redux Toolkit, handling user input, and navigating between screens using Expo Router.

Through this project, practical experience was gained in React Native, TypeScript, Expo, Redux Toolkit, and mobile application development.

The project also provided an opportunity to understand how state management helps keep application data organised and updated when users interact with the application.

## 11. Future Improvements

Possible improvements that could be added in future versions include:

- Adding shopping categories.
- Adding a search feature for shopping items.
- Adding item sorting options.
- Saving shopping list information permanently.
- Adding a total shopping cost calculation.
- Improving the application's user interface.

