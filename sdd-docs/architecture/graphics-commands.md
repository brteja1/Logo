# Graphics language command design

Use one movement function for all position changes except the existing direct
HOME. Check bounded destinations before emitting lines. Keep the checkbox
Boolean and store the bounded override in turtle state. Read the same turtle
state in all five reporters. Validate the complete SETTURTLE list before
calling movement. Update the checkbox from interpreter state during rendering.
