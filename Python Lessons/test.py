# """Create a window that asks for the user's input on the slider value for the max and min values for the slider. Create another button that opens a new window with the slider. The slider should have the min and max values set to the values given by the user."""

from PySide6.QtWidgets import QApplication, QWidget, QVBoxLayout, QPushButton, QLineEdit, QLabel , QHBoxLayout, QSlider, QMessageBox, QCheckBox
import sys
from PySide6.QtCore import Qt
from PySide6.QtGui import QFont

class Slider(QWidget):
    def _init_(self, max_value , min_value, increment):
        super(). _init_()
        self.setWindowTitle("The Slider Window")
        self.slider = QSlider(Qt.Horizontal)
        self.mid_value = (max_value + min_value) // 2
        self.slider.setValue(self.mid_value)
        self.slider.setMaximum(max_value)
        self.slider.setMinimum(min_value)
        self.slider.setSingleStep(increment)

        self.button = QPushButton("Close")
        self.button.clicked.connect(self.close)
        """Make user decide whether or not to record slider values"""
        self.check = QCheckBox("Record Slider Values")
        def is_check_checked():
            # if self.check.isChecked():
            # if state == Qt.Checked:
            if self.check.isChecked():
                print("Values will be recorded")
                self.slider.valueChanged.connect(lambda x: print("Current Slider Value :", x))

            else:
                print("Values will not be recorded")
                self.slider.valueChanged.disconnect()
        self.check.stateChanged.connect(is_check_checked)

        # layout section
        main_layout = QVBoxLayout()
        main_layout.addWidget(self.slider)
        main_layout.addWidget(self.button)
        main_layout.addWidget(self.check)
        # main_layout.addWidget(self.label_1)
        self.setLayout(main_layout)

class Mainwindow(QWidget):
    def open_slider_window(self):
        try:
            max_value = int(self.entry_1.text())
            min_value = int(self.entry_2.text())
            increment = float(self.entry_3.text())
            if max_value <= min_value:
                QMessageBox.critical(self, "Error Message" , "The max value must be greater than the min value")
            elif max_value > min_value:
                self.slider = Slider(max_value , min_value , increment)
                self.slider.show()


        except:
            QMessageBox.about(self, "Error Message" , "Please enter a valid number")
    def _init_(self):
        super(). _init_()
        self.label = QLabel("Enter the max value for your slider :")
        self.label.setFont(QFont("Arial" , 12 , QFont.Bold))
        # self.label.setStyleSheet("color: blue")
        self.entry_1 = QLineEdit()
        self.entry_1.setFont(QFont("Arial" , 12 , QFont.Bold))
        self.entry_1.setPlaceholderText("Enter value here...")
        self.label_2 = QLabel("Enter the min value for your slider :")
        self.label_2.setFont(QFont("Arial" , 12 , QFont.Bold))
        self.entry_2 = QLineEdit()
        self.entry_2.setPlaceholderText("Enter value here...")
        self.entry_2.setFont(QFont("Arial" , 12 , QFont.Bold))
        """ask user for the diff between consecutive numbers for the slider"""
        self.label_3 = QLabel("Increment :")
        self.label_3.setFont(QFont("Arial" , 12 , QFont.Bold))
        self.entry_3 = QLineEdit()
        self.entry_3.setPlaceholderText("Enter value here...")
        self.entry_3.setFont(QFont("Arial" , 12 , QFont.Bold))
        self.label_4= QLabel("Note : Since this window is still under dev, please move the slider with the arrow keys to see the desired results...Gratze \n- The real nigga")

        self.button_1 = QPushButton("Create Slider")
        self.button_2 = QPushButton("Close")
        self.button_2.clicked.connect(self.close)
        self.button_1.clicked.connect(self.open_slider_window)




        # layout section
        main_layout = QVBoxLayout()
        second_layout = QHBoxLayout()
        main_layout.addWidget(self.label)
        main_layout.addWidget(self.entry_1)
        main_layout.addWidget(self.label_2)
        main_layout.addWidget(self.entry_2)
        main_layout.addWidget(self.label_3)
        main_layout.addWidget(self.entry_3)
        main_layout.addWidget(self.label_4)
        second_layout.addWidget(self.button_1)
        second_layout.addWidget(self.button_2)
        main_layout.addLayout(second_layout)
        self.setLayout(main_layout)




app = QApplication(sys.argv)
window = Mainwindow()
window.setWindowTitle("The Main Window")
window.setGeometry(100 , 100 , 300 , 100)
window.show()


app.exec()
